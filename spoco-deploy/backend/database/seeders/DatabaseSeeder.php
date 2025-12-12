<?php

namespace Database\Seeders;

use App\Models\Cause;
use App\Models\Team;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Seed Causes
        $causes = [
            [
                'name' => 'Sponsor a Team',
                'slug' => 'sponsor-a-team',
                'description' => 'Support our sports teams and help them achieve their goals',
                'goal_amount' => 500000,
                'current_amount' => 125000,
                'supports_recurring' => true,
                'is_active' => true,
            ],
            [
                'name' => 'Sponsor an Event',
                'slug' => 'sponsor-an-event',
                'description' => 'Help us organize and host sports events',
                'goal_amount' => 300000,
                'current_amount' => 75000,
                'supports_recurring' => false,
                'is_active' => true,
            ],
            [
                'name' => 'Propel an Athlete',
                'slug' => 'propel-an-athlete',
                'description' => 'Support individual athletes with training and equipment',
                'goal_amount' => 200000,
                'current_amount' => 50000,
                'supports_recurring' => true,
                'is_active' => true,
            ],
            [
                'name' => 'Encourage a Student',
                'slug' => 'encourage-a-student',
                'description' => 'Provide scholarships and educational support',
                'goal_amount' => 400000,
                'current_amount' => 100000,
                'supports_recurring' => true,
                'is_active' => true,
            ],
            [
                'name' => 'Multi-purpose Stadium',
                'slug' => 'multi-purpose-stadium',
                'description' => 'Help us build a modern multi-purpose stadium',
                'goal_amount' => 10000000,
                'current_amount' => 2500000,
                'supports_recurring' => false,
                'is_active' => true,
            ],
            [
                'name' => 'Turf Ground at School',
                'slug' => 'turf-ground',
                'description' => 'Build a modern turf ground for training',
                'goal_amount' => 5000000,
                'current_amount' => 1250000,
                'supports_recurring' => false,
                'is_active' => true,
            ],
        ];

        foreach ($causes as $cause) {
            Cause::create($cause);
        }

        // Seed Teams
        $teams = [
            ['name' => 'Athletics', 'slug' => 'athletics', 'sport_type' => 'Athletics'],
            ['name' => 'Atya-Patya', 'slug' => 'atya-patya', 'sport_type' => 'Traditional'],
            ['name' => 'Cycling', 'slug' => 'cycling', 'sport_type' => 'Mainstream'],
            ['name' => 'Sepak Takraw', 'slug' => 'sepak-takraw', 'sport_type' => 'Traditional'],
            ['name' => 'Hockey', 'slug' => 'hockey', 'sport_type' => 'Mainstream'],
            ['name' => 'Kho-Kho', 'slug' => 'kho-kho', 'sport_type' => 'Traditional'],
            ['name' => 'Wrestling', 'slug' => 'wrestling', 'sport_type' => 'Mainstream'],
            ['name' => 'Malkhamb', 'slug' => 'malkhamb', 'sport_type' => 'Traditional'],
        ];

        foreach ($teams as $team) {
            Team::firstOrCreate(
                ['slug' => $team['slug']],
                $team
            );
        }
    }
}










