<?php

declare(strict_types=1);

// Autoloader sederhana: FlipPlay\Models\Anime => src/Models/Anime.php
spl_autoload_register(function (string $class): void {
    $prefix = 'FlipPlay\\';
    if (strpos($class, $prefix) !== 0) {
        return;
    }
    $file = __DIR__ . '/src/' . str_replace('\\', '/', substr($class, strlen($prefix))) . '.php';
    if (file_exists($file)) {
        require_once $file;
    }
});

use FlipPlay\Models\Anime;
use FlipPlay\Models\Drama;
use FlipPlay\Models\LightNovel;
use FlipPlay\Models\Manga;
use FlipPlay\Models\User;
use FlipPlay\Services\Library;

function section(string $title): void
{
    echo PHP_EOL . "=== {$title} ===" . PHP_EOL;
}

// ---------- Setup ----------
$library = new Library();
$user = new User(1, "Alice");

// 1. Menambahkan media ke dalam library (empat kategori sama seperti di website)
section("1. Menambahkan Media ke Library");

$catalog = [
    [new Anime(1, "Frieren: Beyond Journey's End", ["Adventure", "Drama", "Fantasy"], 2023, 28, "Madhouse"), 9.3],
    [new Anime(2, "Jujutsu Kaisen", ["Action", "Supernatural"], 2020, 24, "MAPPA"), 8.6],
    [new Anime(3, "Your Name", ["Drama", "Romance"], 2016, 1, "CoMix Wave Films"), 8.9],
    [new Drama(4, "Crash Landing on You", ["Romance", "Comedy"], 2019, 16, "tvN"), 8.7],
    [new Drama(5, "Breaking Bad", ["Drama", "Crime"], 2008, 62, "AMC"), 9.5],
    [new Manga(6, "Vagabond", ["Action", "Drama"], 1998, 327, "Takehiko Inoue"), 9.2],
    [new Manga(7, "Berserk", ["Action", "Fantasy"], 1989, 374, "Kentaro Miura"), 9.4],
    [new LightNovel(8, "Sword Art Online", ["Adventure", "Fantasy"], 2009, 27, "Reki Kawahara"), 7.5],
];

foreach ($catalog as [$media, $rating]) {
    $media->setRating($rating);
    $library->addMedia($media);
    echo "Ditambahkan: " . $media->getTitle() . " [" . $media->getType() . "]" . PHP_EOL;
}

// Bukti encapsulation: rating di luar rentang 0-10 ditolak
$catalog[0][0]->setRating(99);
echo "Rating Frieren setelah setRating(99): " . $catalog[0][0]->getRating() . " (tetap valid)" . PHP_EOL;

// 2. Menampilkan daftar media yang tersedia
section("2. Daftar Media Tersedia (" . $library->count() . " item)");
$library->listMedia();

echo PHP_EOL . "Per kategori (sama dengan ?category= di website):" . PHP_EOL;
foreach (["anime", "drama", "manga", "lightnovel"] as $category) {
    echo "  {$category}: " . count($library->filterByCategory($category)) . " item" . PHP_EOL;
}

// 3. Mencari media berdasarkan judul + filter genre
section("3. Pencarian & Filter");
echo "Cari judul 'sword':" . PHP_EOL;
$library->listMedia($library->searchByTitle("sword"));

echo PHP_EOL . "Genre tersedia: " . implode(", ", $library->getGenres()) . PHP_EOL;
echo "Filter genre 'Fantasy':" . PHP_EOL;
$library->listMedia($library->filterByGenre("Fantasy"));

// 4. Menampilkan informasi detail suatu media (polymorphism)
section("4. Detail Media");
$library->showDetail(1); // Anime
$library->showDetail(4); // Drama
$library->showDetail(6); // Manga
$library->showDetail(8); // Light Novel
$library->showDetail(99); // tidak ada

// 5. Menampilkan koleksi media milik pengguna
section("5. Koleksi Milik Pengguna");
foreach ([1, 6, 8] as $id) {
    $user->addToCollection($library->findById($id));
}
$duplicate = $user->addToCollection($library->findById(1));
echo "Tambah duplikat Frieren: " . ($duplicate ? "berhasil" : "ditolak (sudah ada)") . PHP_EOL . PHP_EOL;
$user->showCollection();

// Bonus: output JSON dengan struktur yang sama seperti data di frontend
if (in_array("--json", $argv ?? [], true)) {
    section("JSON (bentuk sama dengan currentData di app.js)");
    echo $library->toJson() . PHP_EOL;
}
