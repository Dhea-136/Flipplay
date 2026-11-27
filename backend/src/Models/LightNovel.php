<?php

declare(strict_types=1);

namespace FlipPlay\Models;

class LightNovel extends Media
{
    public function __construct(
        int $id,
        string $title,
        array $genres,
        int $year,
        private int $volumes,
        private string $author
    ) {
        parent::__construct($id, $title, $genres, $year);
    }

    public function getType(): string
    {
        return "Light Novel";
    }

    public function getCategory(): string
    {
        return "lightnovel";
    }

    public function getDetail(): string
    {
        return "Author: {$this->author} | Volume: {$this->volumes} | Rating: " . number_format($this->getRating(), 1);
    }
}
