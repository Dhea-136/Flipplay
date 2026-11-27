<?php

declare(strict_types=1);

namespace FlipPlay\Models;

class Anime extends Media
{
    public function __construct(
        int $id,
        string $title,
        array $genres,
        int $year,
        private int $episodes,
        private string $studio
    ) {
        parent::__construct($id, $title, $genres, $year);
    }

    public function getType(): string
    {
        return "Anime";
    }

    public function getCategory(): string
    {
        return "anime";
    }

    public function getDetail(): string
    {
        return "Studio: {$this->studio} | Episode: {$this->episodes} | Rating: " . number_format($this->getRating(), 1);
    }
}
