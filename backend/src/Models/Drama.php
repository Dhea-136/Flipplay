<?php

declare(strict_types=1);

namespace FlipPlay\Models;

class Drama extends Media
{
    public function __construct(
        int $id,
        string $title,
        array $genres,
        int $year,
        private int $episodes,
        private string $network
    ) {
        parent::__construct($id, $title, $genres, $year);
    }

    public function getType(): string
    {
        return "Drama";
    }

    public function getCategory(): string
    {
        return "drama";
    }

    public function getDetail(): string
    {
        return "Network: {$this->network} | Episode: {$this->episodes} | Rating: " . number_format($this->getRating(), 1);
    }
}
