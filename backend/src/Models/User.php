<?php

declare(strict_types=1);

namespace FlipPlay\Models;

class User
{
    /** @var Media[] */
    private array $collection = [];

    public function __construct(
        private int $userId,
        private string $name
    ) {
    }

    public function getUserId(): int
    {
        return $this->userId;
    }

    public function getName(): string
    {
        return $this->name;
    }

    public function addToCollection(Media $media): bool
    {
        if ($this->hasMedia($media)) {
            return false; // sudah ada di koleksi
        }
        $this->collection[] = $media;
        return true;
    }

    public function hasMedia(Media $media): bool
    {
        foreach ($this->collection as $item) {
            if ($item->getId() === $media->getId()) {
                return true;
            }
        }
        return false;
    }

    /** @return Media[] */
    public function getCollection(): array
    {
        return $this->collection;
    }

    public function showCollection(): void
    {
        echo "Koleksi milik {$this->name} (" . count($this->collection) . " item):" . PHP_EOL;

        if (empty($this->collection)) {
            echo "  (koleksi masih kosong)" . PHP_EOL;
            return;
        }

        foreach ($this->collection as $media) {
            echo "  - " . $media->getTitle() . " (" . $media->getType() . ")" . PHP_EOL;
        }
    }
}

