<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'alice@flipplay.test'],
            [
                'name' => 'Alice',
                'password' => Hash::make('password123'),
            ]
        );
    }
}
