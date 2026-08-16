<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminUsersTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        return User::factory()->create(['role' => UserRole::Admin]);
    }

    private function staff(): User
    {
        return User::factory()->create(['role' => UserRole::Staff]);
    }

    public function test_admin_can_create_user(): void
    {
        $this->actingAs($this->admin())
            ->post('/admin/users', [
                'name' => 'New Staff',
                'email' => 'staff@example.com',
                'password' => 'secret1234',
                'password_confirmation' => 'secret1234',
                'role' => 'staff',
            ])
            ->assertRedirect(route('admin.users.index'))
            ->assertSessionHas('success');

        $this->assertDatabaseHas('users', [
            'email' => 'staff@example.com',
            'role' => 'staff',
        ]);
    }

    public function test_admin_can_list_users(): void
    {
        User::factory()->count(3)->create();

        $this->actingAs($this->admin())
            ->get('/admin/users')
            ->assertOk();
    }

    public function test_staff_cannot_access_admin_pages(): void
    {
        $this->actingAs($this->staff())
            ->get('/admin/users')
            ->assertForbidden();
    }

    public function test_staff_cannot_create_user(): void
    {
        $this->actingAs($this->staff())
            ->post('/admin/users', [
                'name' => 'Hacker',
                'email' => 'hacker@example.com',
                'password' => 'secret1234',
                'password_confirmation' => 'secret1234',
                'role' => 'admin',
            ])
            ->assertForbidden();

        $this->assertDatabaseMissing('users', ['email' => 'hacker@example.com']);
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $this->get('/admin/users')->assertRedirect(route('login'));

        $this->post('/admin/users')->assertRedirect(route('login'));
    }

    public function test_create_user_validates_input(): void
    {
        $this->actingAs($this->admin())
            ->post('/admin/users', [
                'name' => '',
                'email' => 'not-an-email',
                'password' => 'short',
                'password_confirmation' => 'short',
                'role' => 'superadmin',
            ])
            ->assertSessionHasErrors(['name', 'email', 'password', 'role']);
    }

    public function test_create_user_requires_unique_email(): void
    {
        $existing = User::factory()->create();

        $this->actingAs($this->admin())
            ->post('/admin/users', [
                'name' => 'Duplicate',
                'email' => $existing->email,
                'password' => 'secret1234',
                'password_confirmation' => 'secret1234',
                'role' => 'staff',
            ])
            ->assertSessionHasErrors('email');
    }
}
