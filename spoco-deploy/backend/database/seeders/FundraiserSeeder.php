<?php

namespace Database\Seeders;

use App\Models\Fundraiser;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class FundraiserSeeder extends Seeder
{
    public function run(): void
    {
        // Create default admin/fundraiser user
        // Note: Password is set as plain text because the Fundraiser model has 'password' => 'hashed' in casts
        $fundraiser = Fundraiser::firstOrCreate(
            ['email' => 'admin@spoco.org'],
            [
                'name' => 'Admin User',
                'email' => 'admin@spoco.org',
                'password' => 'admin123', // Model will auto-hash this
                'phone' => '+919370374550',
                'is_active' => true,
            ]
        );
        
        // If fundraiser already exists, update password if needed
        if (!$fundraiser->wasRecentlyCreated) {
            $fundraiser->password = 'admin123'; // Model will auto-hash this
            $fundraiser->save();
        }

        $this->command->info('Fundraiser user created:');
        $this->command->info('Email: admin@spoco.org');
        $this->command->info('Password: admin123');
        $this->command->warn('⚠️  Please change the password after first login!');
    }
}

