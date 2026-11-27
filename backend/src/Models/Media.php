<?php

declare(strict_types=1);

namespace FlipPlay\Models;

abstract class Media
{
    private float $rating = 0.0;

    public function __construct(
        protected int $id,
        protected string $title,
        protected array $genres,
        protected int $year
    ) {
    }

    public function getId(): int
    {
        return $this->id;
    }

    public function getTitle(): string
    {
        return $this->title;
    }

    /** @return string[] */
    public function getGenres(): array
    {
        return $this->genres;
    }

    public function getYear(): int
    {
        return $this->year;
    }

    public function getRating(): float
    {
        return $this->rating;
    }

    public function setRating(float $rating): void
    {
        if ($rating >= 0 && $rating <= 10) {
            $this->rating = $rating;
        }
    }

    public function hasGenre(string $genre): bool
    {
        foreach ($this->genres as $g) {
            if (strcasecmp($g, $genre) === 0) {
                return true;
            }
        }
        return false;
    }

    abstract public function getType(): string;      // "Anime", "Light Novel", ...

    abstract public function getCategory(): string;  // "anime", "lightnovel", ... (sama dengan ?category= di frontend)

    abstract public function getDetail(): string;

    public function getSummary(): string
    {
        return sprintf(
            "[%s] #%d %s (%d) - %s",
            $this->getType(),
            $this->id,
            $this->title,
            $this->year,
            implode(", ", $this->genres)
        );
    }

    /** Bentuk array yang sama dengan objek di app.js (siap di-json_encode) */
    public function toArray(): array
    {
        return [
            'id'     => $this->id,
            'title'  => $this->title,
            'genres' => $this->genres,
            'year'   => $this->year,
            'type'   => $this->getType(),
        ];
    }
}
