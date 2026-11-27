
// API URL
const API_URLS = {

    anime:
        "https://api.tenrai.org/v1/anime?limit=24&sfw=true",

    drama:
        "https://api.tvmaze.com/shows?page=0",

    manga:
        "https://graphql.anilist.co",

    lightnovel:
        "https://openlibrary.org/search.json?q=light%20novel&limit=24"
};

// STATE
let currentCategory = "";

let currentGenre = "All";

let currentData = [];

// CATEGORY INFORMATION
const categoryInfo = {

    anime: {
        label: "ANIME COLLECTION",

        title: "Discover Anime",

        description:
            "Temukan berbagai anime dari berbagai genre favoritmu."
    },

    drama: {
        label: "DRAMA COLLECTION",

        title: "Discover Drama",

        description:
            "Temukan berbagai drama dan serial TV menarik."
    },

    manga: {
        label: "MANGA COLLECTION",

        title: "Discover Manga",

        description:
            "Jelajahi manga dari berbagai cerita dan genre."
    },

    lightnovel: {
        label: "LIGHT NOVEL COLLECTION",

        title: "Discover Light Novel",

        description:
            "Temukan berbagai light novel dan cerita berbasis buku."
    }

};


// FETCH API
async function fetchCategoryData(category) {

    showLoading();

    hideError();

    apiResult.innerHTML = "";

    emptyState.classList.add("hidden");

    genreButtons.innerHTML = "";


    try {

        let response;

        let data;

        // ANIME
        if (category === "anime") {

            response =
                await fetch(API_URLS.anime);

            if (!response.ok) {

                throw new Error(
                    `HTTP Error: ${response.status}`
                );

            }

            data =
                await response.json();


            const animeList =
                data.data || [];


            currentData =
                animeList.map((item) => ({

                    id:
                        item.mal_id,

                    title:
                        item.title ||
                        item.title_english ||
                        "Untitled",

                    image:
                        item.images?.jpg?.large_image_url ||
                        item.images?.jpg?.image_url ||
                        "",

                    genres:
                        Array.isArray(item.genres)
                            ? item.genres.map(
                                (genre) => genre.name
                            )
                            : [],

                    year:
                        item.year ||
                        item.aired?.from?.substring(0, 4) ||
                        "Unknown",

                    type:
                        "Anime"

                }));

        }


        // DRAMA
        else if (category === "drama") {

            response =
                await fetch(API_URLS.drama);

            if (!response.ok) {

                throw new Error(
                    `HTTP Error: ${response.status}`
                );

            }

            data =
                await response.json();


            currentData =
                data.map((item) => ({

                    id:
                        item.id,

                    title:
                        item.name ||
                        "Untitled",

                    image:
                        item.image?.medium ||
                        item.image?.original ||
                        "",

                    genres:
                        item.genres || [],

                    year:
                        item.premiered
                            ? item.premiered.substring(0, 4)
                            : "Unknown",

                    type:
                        "Drama"

                }));

        }


       // MANGA
        else if (category === "manga") {

            const query = `
                query {
                    Page(perPage: 24) {

                        media(
                            type: MANGA,
                            sort: POPULARITY_DESC
                        ) {

                            id

                            title {
                                romaji
                                english
                            }

                            coverImage {
                                large
                                medium
                            }

                            genres

                            startDate {
                                year
                            }

                            format
                        }
                    }
                }
            `;


            response =
                await fetch(
                    API_URLS.manga,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify({
                                query: query
                            })
                    }
                );


            if (!response.ok) {

                throw new Error(
                    `HTTP Error: ${response.status}`
                );

            }


            data =
                await response.json();


            const mangaList =
                data.data?.Page?.media || [];


            currentData =
                mangaList
                    .filter(
                        (item) =>
                            item.format !== "NOVEL"
                    )
                    .map((item) => ({

                        id:
                            item.id,

                        title:
                            item.title?.english ||
                            item.title?.romaji ||
                            "Untitled",

                        image:
                            item.coverImage?.large ||
                            item.coverImage?.medium ||
                            "",

                        genres:
                            item.genres || [],

                        year:
                            item.startDate?.year ||
                            "Unknown",

                        type:
                            "Manga"

                    }));

        }


        // LIGHT NOVEL
        else if (category === "lightnovel") {

            response =
                await fetch(
                    API_URLS.lightnovel
                );


            if (!response.ok) {

                throw new Error(
                    `HTTP Error: ${response.status}`
                );

            }


            data =
                await response.json();


            currentData =
                (data.docs || [])
                    .map((item) => ({

                        id:
                            item.key,

                        title:
                            item.title ||
                            "Untitled",

                        image:
                            item.cover_i
                                ? `https://covers.openlibrary.org/b/id/${item.cover_i}-L.jpg`
                                : "",

                        genres:
                            item.subject?.slice(0, 5) ||
                            ["Light Novel"],

                        year:
                            item.first_publish_year ||
                            "Unknown",

                        type:
                            "Light Novel"

                    }));

        }

        hideLoading();

        createGenreButtons();

        renderData();

    }


    catch (error) {

        hideLoading();

        showError(
            "Gagal mengambil data dari API. Silakan coba lagi."
        );

        console.error(
            "API Error:",
            error
        );

    }

}


// CREATE GENRE
function createGenreButtons() {

    const allGenres =
        currentData
            .flatMap(
                (item) => item.genres
            )
            .filter(Boolean);


    const uniqueGenres =
        [...new Set(allGenres)]
            .slice(0, 8);


    genreButtons.innerHTML = "";


    // ALL BUTTON
    const allButton =
        document.createElement("button");

    allButton.type = "button";

    allButton.textContent = "All";

    allButton.className =
        getGenreButtonClass("All");


    allButton.addEventListener(
        "click",
        () => {

            currentGenre = "All";

            updateGenreButtonStyle();

            renderData();

        }
    );


    genreButtons.appendChild(
        allButton
    );


    // GENRE BUTTONS
    uniqueGenres.forEach(
        (genre) => {

            const button =
                document.createElement("button");

            button.type = "button";

            button.textContent = genre;

            button.className =
                getGenreButtonClass(genre);


            button.addEventListener(
                "click",
                () => {

                    currentGenre = genre;

                    updateGenreButtonStyle();

                    renderData();

                }
            );


            genreButtons.appendChild(
                button
            );

        }
    );

}

// GENRE BUTTON STYLE
function getGenreButtonClass(genre) {

    const baseClass =
        "rounded-full px-4 py-2 text-sm font-semibold transition";


    if (genre === currentGenre) {

        return `${baseClass}
                bg-[#6F1D32]
                text-white`;

    }


    return `${baseClass}
            border border-[#6F1D32]
            text-[#6F1D32]
            hover:bg-[#6F1D32]
            hover:text-white`;

}

// UPDATE GENRE BUTTON STYLE
function updateGenreButtonStyle() {

    const buttons =
        genreButtons.querySelectorAll(
            "button"
        );


    buttons.forEach(
        (button) => {

            const genre =
                button.textContent;

            button.className =
                getGenreButtonClass(
                    genre
                );

        }
    );

}

// REAL-TIME SEARCH
searchInput.addEventListener(
    "input",
    () => {

        renderData();

    }
);

// FILTER DATA
function getFilteredData() {

    const keyword =
        searchInput.value
            .toLowerCase()
            .trim();


    return currentData.filter(
        (item) => {

            const matchTitle =
                item.title
                    .toLowerCase()
                    .includes(keyword);


            const matchGenre =
                currentGenre === "All" ||
                item.genres.includes(
                    currentGenre
                );


            return (
                matchTitle &&
                matchGenre
            );

        }
    );

}

// RENDER DATA
function renderData() {

    const filteredData =
        getFilteredData();


    apiResult.innerHTML = "";


    if (
        filteredData.length === 0
    ) {

        emptyState.classList.remove(
            "hidden"
        );

        return;

    }


    emptyState.classList.add(
        "hidden"
    );

    const cards =
        filteredData.map(
            (item) => {

                const image =
                    item.image ||
                    "https://placehold.co/600x800?text=No+Image";


                const genres =
                    item.genres.length > 0
                        ? item.genres
                            .slice(0, 3)
                            .join(", ")
                        : "No genre";


                // ==================================================
                // TEMPLATE LITERAL
                // ==================================================

                return `

                    <article
                        class="overflow-hidden
                               rounded-2xl
                               bg-[#FFF9F0]
                               shadow-sm
                               transition
                               hover:-translate-y-1
                               hover:shadow-md"
                    >

                        <img
                            src="${image}"
                            alt="${item.title}"
                            class="h-64 w-full object-cover"

                            onerror="
                                this.src='https://placehold.co/600x800?text=No+Image'
                            "
                        >

                        <div class="p-5">

                            <p
                                class="text-xs font-semibold
                                       uppercase
                                       tracking-wide
                                       text-[#8E3048]"
                            >
                                ${item.type}
                            </p>


                            <h3
                                class="mt-2 line-clamp-2
                                       text-lg font-bold
                                       text-[#6F1D32]"
                            >
                                ${item.title}
                            </h3>


                            <p
                                class="mt-2 text-sm
                                       text-gray-600"
                            >
                                Genre:
                                ${genres}
                            </p>


                            <p
                                class="mt-2 text-sm
                                       text-gray-500"
                            >
                                Year:
                                ${item.year}
                            </p>

                        </div>

                    </article>

                `;

            }
        );


    apiResult.innerHTML =
        cards.join("");

}


// ======================================================
// LOADING
// ======================================================

function showLoading() {

    loadingState.classList.remove(
        "hidden"
    );

}


function hideLoading() {

    loadingState.classList.add(
        "hidden"
    );

}


// ======================================================
// ERROR
// ======================================================

function showError(message) {

    errorState.textContent =
        message;

    errorState.classList.remove(
        "hidden"
    );

}


function hideError() {

    errorState.classList.add(
        "hidden"
    );

}