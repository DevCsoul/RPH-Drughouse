<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserManagementTest extends TestCase
{
    use RefreshDatabase;

    private function adminToken(): string
    {
        return User::factory()
            ->create(['role' => UserRole::Admin])
            ->createToken('test')->plainTextToken;
    }

    private function staffToken(): string
    {
        return User::factory()
            ->create(['role' => UserRole::Staff])
            ->createToken('test')->plainTextToken;
    }

    public function test_admin_can_create_user(): void
    {
        $this->withToken($this->adminToken())
            ->postJson('/api/users', [
                'name' => 'New Staff',
                'email' => 'staff@example.com',
                'password' => 'secret1234',
                'password_confirmation' => 'secret1234',
                'role' => 'staff',
            ])
            ->assertCreated()
            ->assertJsonPath('data.email', 'staff@example.com')
            ->assertJsonPath('data.role', 'staff');

        $this->assertDatabaseHas('users', [
            'email' => 'staff@example.com',
            'role' => 'staff',
        ]);
    }

    public function test_admin_can_list_users(): void
    {
        User::factory()->count(3)->create();

        $this->withToken($this->adminToken())
            ->getJson('/api/users')
            ->assertOk()
            ->assertJsonStructure(['data', 'links', 'meta']);
    }

    public function test_staff_cannot_create_user(): void
    {
        $this->withToken($this->staffToken())
            ->postJson('/api/users', [
                'name' => 'Hacker',
                'email' => 'hacker@example.com',
                'password' => 'secret1234',
                'password_confirmation' => 'secret1234',
                'role' => 'admin',
            ])
            ->assertForbidden();
    }

    public function test_staff_cannot_list_users(): void
    {
        $this->withToken($this->staffToken())
            ->getJson('/api/users')
            ->assertForbidden();
    }

    public function test_guest_cannot_create_user(): void
    {
        $this->postJson('/api/users', [
            'name' => 'Guest',
            'email' => 'guest@example.com',
            'password' => 'secret1234',
            'password_confirmation' => 'secret1234',
            'role' => 'staff',
        ])->assertUnauthorized();
    }

    public function test_create_user_validates_input(): void
    {
        $this->withToken($this->adminToken())
            ->postJson('/api/users', [
                'name' => '',
                'email' => 'not-an-email',
                'password' => 'short',
                'password_confirmation' => 'short',
                'role' => 'superadmin',
            ])
            ->assertUnprocessable();
    }

    public function test_create_user_requires_unique_email(): void
    {
        $existing = User::factory()->create();

        $this->withToken($this->adminToken())
            ->postJson('/api/users', [
                'name' => 'Duplicate',
                'email' => $existing->email,
                'password' => 'secret1234',
                'password_confirmation' => 'secret1234',
                'role' => 'staff',
            ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('email');
    }
}
