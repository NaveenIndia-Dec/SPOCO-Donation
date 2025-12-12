<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('fundraiser_donors', function (Blueprint $table) {
            if (!Schema::hasColumn('fundraiser_donors', 'cause_id')) {
                $table->foreignId('cause_id')->nullable()->after('team_id')->constrained('causes')->onDelete('set null');
            }
            if (!Schema::hasColumn('fundraiser_donors', 'event_id')) {
                $table->foreignId('event_id')->nullable()->after('cause_id')->constrained('events')->onDelete('set null');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('fundraiser_donors', function (Blueprint $table) {
            if (Schema::hasColumn('fundraiser_donors', 'cause_id')) {
                $table->dropForeign(['cause_id']);
                $table->dropColumn('cause_id');
            }
            if (Schema::hasColumn('fundraiser_donors', 'event_id')) {
                $table->dropForeign(['event_id']);
                $table->dropColumn('event_id');
            }
        });
    }
};




