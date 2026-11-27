<?php

declare(strict_types=1);

namespace FlipPlay\Models;

class Manga extends Media
{
    public function __construct(
        int $id,
        string $title,
        array $genres,
        int $year,
        private int $chapters,
        private string $author
    ) {
        parent::__construct($id, $title, $genres, $year);
    }

    public function getType(): string
    {
        return "Manga";
    }

    public function getCategory(): string
    {
        return "manga";
    }

    public function getDetail(): string
    {
        return "Author: {$this->author} | Chapter: {$this->chapters} | Rating: " . number_format($this->getRating(), 1);
    }
}
