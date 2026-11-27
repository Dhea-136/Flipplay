<?php

declare(strict_types=1);

namespace FlipPlay\Services;

use FlipPlay\Models\Media;

/**
 * Padanan sisi server dari alur di frontend:
 * fetch data -> daftar genre -> filter genre -> search judul -> render.
 */
class Library
{
    /** @var Media[] */
    private array $mediaList = [];

    public function addMedia(Media $media): void
    {
        $this->mediaList[] = $media;
    }

    /** @return Media[] */
    public function getAllMedia(): array
    {
        return $this->mediaList;
    }

    public function count(): int
    {
        return count($this->mediaList);
    }

    /** @param Media[]|null $list */
    public function listMedia(?array $list = null): void
    {
        foreach ($list ?? $this->mediaList as $media) {
            echo $media->getSummary() . PHP_EOL;
        }
    }

    /** Padanan getFilteredData() bagian search: partial match, case-insensitive */
    public function searchByTitle(string $keyword): array
    {
        return array_values(array_filter(
            $this->mediaList,
            fn(Media $m): bool => stripos($m->getTitle(), $keyword) !== false
        ));
    }

    /** Padanan ?category=anime|drama|manga|lightnovel */
    public function filterByCategory(string $category): array
    {
        return array_values(array_filter(
            $this->mediaList,
            fn(Media $m): bool => $m->getCategory() === $category
        ));
    }

    /** Padanan tombol genre; "All" mengembalikan semua data */
    public function filterByGenre(string $genre): array
    {
        if (strcasecmp($genre, "All") === 0) {
            return $this->mediaList;
        }

        return array_values(array_filter(
            $this->mediaList,
            fn(Media $m): bool => $m->hasGenre($genre)
        ));
    }

    /** Padanan createGenreButtons(): daftar genre unik dari semua media */
    public function getGenres(): array
    {
        $genres = [];
        foreach ($this->mediaList as $media) {
            $genres = array_merge($genres, $media->getGenres());
        }
        $genres = array_unique($genres);
        sort($genres);
        return $genres;
    }

    public function findById(int $id): ?Media
    {
        foreach ($this->mediaList as $media) {
            if ($media->getId() === $id) {
                return $media;
            }
        }
        return null;
    }

    public function showDetail(int $id): void
    {
        $media = $this->findById($id);

        if ($media === null) {
            echo "Media dengan ID {$id} tidak ditemukan." . PHP_EOL;
            return;
        }

        echo $media->getSummary() . PHP_EOL;
        echo "  " . $media->getDetail() . PHP_EOL;
    }

    /** Output JSON dengan struktur sama seperti currentData di app.js */
    public function toJson(): string
    {
        return json_encode(
            array_map(fn(Media $m): array => $m->toArray(), $this->mediaList),
            JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE
        );
    }
}
