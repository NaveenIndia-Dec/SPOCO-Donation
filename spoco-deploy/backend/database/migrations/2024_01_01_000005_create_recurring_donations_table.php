<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('recurring_donations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('donor_id')->constrained()->onDelete('cascade');
            $table->foreignId('cause_id')->nullable()->constrained()->onDelete('set null');
            $table->foreignId('team_id')->nullable()->constrained()->onDelete('set null');
            $table->decimal('amount', 15, 2);
            $table->enum('frequency', ['monthly', 'quarterly', 'yearly']);
            $table->date('start_date');
            $table->date('next_donation_date');
            $table->date('end_date')->nullable();
            $table->enum('status', ['active', 'paused', 'cancelled', 'completed'])->default('active');
            $table->integer('total_donations')->default(0);
            $table->text('purpose')->nullable();
            $table->timestamps();
        });
        
        // Add foreign key constraint after recurring_donations table is created
        Schema::table('donations', function (Blueprint $table) {
            $table->foreign('recurring_donation_id')->references('id')->on('recurring_donations')->onDelete('set null');
        });
    }

    public function down(): void
    {
        Schema::table('donations', function (Blueprint $table) {
            $table->dropForeign(['recurring_donation_id']);
        });
        Schema::dropIfExists('recurring_donations');
    }
};


