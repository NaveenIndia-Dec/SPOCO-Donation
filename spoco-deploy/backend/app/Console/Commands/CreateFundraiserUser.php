<?php

namespace App\Console\Commands;

use App\Models\Fundraiser;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class CreateFundraiserUser extends Command
{
    protected $signature = 'fundraiser:create {email} {name} {password}';
    protected $description = 'Create a new fundraiser/admin user';

    public function handle()
    {
        $email = $this->argument('email');
        $name = $this->argument('name');
        $password = $this->argument('password');

        if (Fundraiser::where('email', $email)->exists()) {
            $this->error("Fundraiser with email {$email} already exists!");
            return 1;
        }

        $fundraiser = Fundraiser::create([
            'name' => $name,
            'email' => $email,
            'password' => Hash::make($password),
            'is_active' => true,
        ]);

        $this->info("Fundraiser user created successfully!");
        $this->info("Email: {$fundraiser->email}");
        $this->info("Name: {$fundraiser->name}");
        $this->info("ID: {$fundraiser->id}");

        return 0;
    }
}
