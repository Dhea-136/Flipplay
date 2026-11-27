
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

// GET CATEGORY FROM URL

const params =
    new URLSearchParams(
        window.location.search
    );

const currentCategory =
    params.get("category") || "anime";

// DOM ELEMENTS

const apiCategoryLabel =
    document.getElementById(
        "api-category-label"
    );

const apiCategoryTitle =
    document.getElementById(
        "api-category-title"
    );

const apiCategoryDescription =
    document.getElementById(
        "api-category-description"
    );

const searchInput =
    document.getElementById(
        "search-input"
    );

const genreButtons =
    document.getElementById(
        "genre-buttons"
    );

const apiResult =
    document.getElementById(
        "api-result"
    );

const loadingState =
    document.getElementById(
        "loading-state"
    );

const errorState =
    document.getElementById(
        "error-state"
    );

const emptyState =
    document.getElementById(
        "empty-state"
    );

// STATE

let currentAura = "All";

let currentData = [];

// CATEGORY INFORMATION

const categoryInfo = {
    anime: {
        label:
            "ANIME COLLECTION",

        title:
            "Discover Anime",

        description:
            "Temukan berbagai anime dari berbagai genre favoritmu."
    },

    drama: {
        label:
            "DRAMA COLLECTION",

        title:
            "Discover Drama",

        description:
            "Temukan berbagai drama dan serial TV menarik."
    },

    manga: {
        label:
            "MANGA COLLECTION",

        title:
            "Discover Manga",

        description:
            "Jelajahi manga dari berbagai cerita dan genre."
    },

    lightnovel: {
        label:
            "LIGHT NOVEL COLLECTION",

        title:
            "Discover Light Novel",

        description:
            "Temukan berbagai light novel dan cerita berbasis buku."
    }
};

// AURA CONFIGURATION

const auraConfig = {
    "High Energy": [
        "Action",
        "Adventure",
        "Sports",
        "Comedy",
        "Shounen",
        "Super Power",
        "Martial Arts",
        "Music"
    ],

    "Melancholy": [
        "Drama",
        "Romance",
        "Psychological",
        "Tragedy",
        "School",
        "Seinen",
        "Mystery"
    ],

    "Binge Mode": [
        "Fantasy",
        "Adventure",
        "Comedy",
        "Action",
        "Romance",
        "Drama",
        "Thriller",
        "Mystery"
    ]
};

// INITIALIZE PAGE

function initializePage() {

    const info =
        categoryInfo[currentCategory];

    if (!info) {

        window.location.href =
            "index.html";

        return;
    }

    apiCategoryLabel.textContent =
        info.label;

    apiCategoryTitle.textContent =
        info.title;

    apiCategoryDescription.textContent =
        info.description;

    fetchCategoryData();
}

initializePage();


async function fetchCategoryData() {

    showLoading();

    hideError();

    apiResult.innerHTML = "";

    emptyState.classList.add(
        "hidden"
    );

    genreButtons.innerHTML = "";

    try {

        let response;

        let data;

        // ANIME

        if (
            currentCategory === "anime"
        ) {

            if (!navigator.onLine) {

                throw new Error(
                    "No Internet Connection"
                );
            }

            response =
                await fetch(
                    API_URLS.anime,
                    {
                        cache:
                            "no-store"
                    }
                );

            if (!response.ok) {

                throw new Error(
                    `HTTP Error: ${response.status}`
                );
            }

            data =
                await response.json();

            const animeList =
                data.data ||
                data.results ||
                [];

            currentData =
                animeList.map(
                    (item) => ({

                        id:
                            item.mal_id ||
                            item.id,

                        title:
                            item.title ||
                            item.title_english ||
                            "Untitled",

                        image:
                            item.images?.jpg
                                ?.large_image_url ||
                            item.images?.jpg
                                ?.image_url ||
                            item.image ||
                            "",

                        genres:
                            Array.isArray(
                                item.genres
                            )
                                ? item.genres.map(
                                    (genre) =>
                                        typeof genre ===
                                        "string"
                                            ? genre
                                            : genre.name
                                )
                                : [],

                        year:
                            item.year ||
                            item.aired?.from
                                ?.substring(0, 4) ||
                            "Unknown",

                        type:
                            "Anime"
                    })
                );
        }

        // DRAMA

        else if (
            currentCategory === "drama"
        ) {

            if (!navigator.onLine) {

                throw new Error(
                    "No Internet Connection"
                );
            }

            response =
                await fetch(
                    API_URLS.drama,
                    {
                        cache:
                            "no-store"
                    }
                );

            if (!response.ok) {

                throw new Error(
                    `HTTP Error: ${response.status}`
                );
            }

            data =
                await response.json();

            currentData =
                data.map(
                    (item) => ({

                        id:
                            item.id,

                        title:
                            item.name ||
                            "Untitled",

                        image:
                            item.image?.original ||
                            item.image?.medium ||
                            "",

                        genres:
                            item.genres ||
                            [],

                        year:
                            item.premiered
                                ? item.premiered
                                    .substring(0, 4)
                                : "Unknown",

                        type:
                            "Drama"
                    })
                );
        }

        // MANGA

        else if (
            currentCategory === "manga"
        ) {

            if (!navigator.onLine) {

                throw new Error(
                    "No Internet Connection"
                );
            }

            const query = `
                query {
                    Page(
                        perPage: 30
                    ) {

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
                        method:
                            "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify({
                                query:
                                    query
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
                data.data
                    ?.Page
                    ?.media || [];

            currentData =
                mangaList
                    .filter(
                        (item) =>
                            item.format !==
                            "NOVEL"
                    )
                    .map(
                        (item) => ({

                            id:
                                item.id,

                            title:
                                item.title
                                    ?.english ||
                                item.title
                                    ?.romaji ||
                                "Untitled",

                            image:
                                item.coverImage
                                    ?.large ||
                                item.coverImage
                                    ?.medium ||
                                "",

                            genres:
                                item.genres ||
                                [],

                            year:
                                item.startDate
                                    ?.year ||
                                "Unknown",

                            type:
                                "Manga"
                        })
                    );
        }

        // LIGHT NOVEL

        else if (
            currentCategory ===
            "lightnovel"
        ) {

            if (!navigator.onLine) {

                throw new Error(
                    "No Internet Connection"
                );
            }

            response =
                await fetch(
                    API_URLS.lightnovel,
                    {
                        cache:
                            "no-store"
                    }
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
                    .map(
                        (item) => ({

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
                                item.subject
                                    ?.slice(
                                        0,
                                        5
                                    ) ||
                                [
                                    "Light Novel"
                                ],

                            year:
                                item.first_publish_year ||
                                "Unknown",

                            type:
                                "Light Novel"
                        })
                    );
        }

        // SUCCESS

        hideLoading();

        createAuraButtons();

        renderData();

    }

    // ERROR HANDLING

    catch (error) {

        hideLoading();

        currentData = [];

        apiResult.innerHTML = "";

        genreButtons.innerHTML = "";

        showError(
            "Gagal mengambil data dari API. Silakan coba lagi."
        );

        console.error(
            "API Error:",
            error
        );
    }
}

// CREATE AURA BUTTONS

function createAuraButtons() {

    genreButtons.innerHTML = "";

    const auraNames = [
        "All",
        "High Energy",
        "Melancholy",
        "Binge Mode"
    ];

    auraNames.forEach(
        (aura) => {

            const button =
                document.createElement(
                    "button"
                );

            button.type =
                "button";

            button.textContent =
                aura;

            button.className =
                getAuraButtonClass(
                    aura
                );

            button.addEventListener(
                "click",
                () => {

                    currentAura =
                        aura;

                    updateAuraButtonStyle();

                    renderData();
                }
            );

            genreButtons.appendChild(
                button
            );
        }
    );
}

// AURA BUTTON STYLE

function getAuraButtonClass(
    aura
) {

    const baseClass =
        "rounded-full px-4 py-2 text-sm font-semibold transition";

    if (
        aura === currentAura
    ) {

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

// UPDATE AURA BUTTON STYLE

function updateAuraButtonStyle() {

    const buttons =
        genreButtons
            .querySelectorAll(
                "button"
            );

    buttons.forEach(
        (button) => {

            const aura =
                button.textContent;

            button.className =
                getAuraButtonClass(
                    aura
                );
        }
    );
}

// REAL-TIME SEARCH
// EVENT: INPUT

searchInput.addEventListener(
    "input",
    () => {

        renderData();
    }
);

// CHECK AURA

function isAuraMatch(item) {

    if (
        currentAura === "All"
    ) {

        return true;
    }

    const selectedGenres =
        auraConfig[
            currentAura
        ] || [];

    return item.genres.some(
        (genre) =>
            selectedGenres.includes(
                genre
            )
    );
}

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
                    .includes(
                        keyword
                    );

            const auraMatched =
                isAuraMatch(item);

            return (
                matchTitle &&
                auraMatched
            );
        }
    );
}
// RENDER DATA

function renderData() {

    const filteredData =
        getFilteredData();

    apiResult.innerHTML =
        "";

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

    // ARRAY METHOD: map()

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

                // TEMPLATE LITERAL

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

// ERROR

function showError(
    message
) {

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