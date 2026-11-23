<?php

namespace Tests\Feature;

use App\Mail\BookingConfirmed;
use App\Models\Booking;
use App\Models\Setting;
use App\Models\User;
use App\Support\Payments;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class PaymentOptionsTest extends TestCase
{
    use RefreshDatabase;

    // public example values, never a real account
    private const IBAN = 'GB82WEST12345698765432';

    private function booking(string $locale = 'en'): Booking
    {
        return Booking::create([
            'first_name' => 'Ana', 'last_name' => 'Lopez', 'email' => 'ana@example.test', 'adults' => 2, 'children' => 0, 'currency' => 'EUR',
            'locale' => $locale, 'deposit_amount' => 120, 'total_price' => 800, 'price_per_person' => 400,
        ]);
    }

    private function bank(array $override = []): array
    {
        return array_replace(['bank' => 'Example Bank', 'holder' => 'Jane Example', 'currency' => 'Moroccan Dirham (MAD)', 'iban' => 'gb82 west 1234 5698 7654 32', 'swift' => 'deutdeff'], $override);
    }

    public function test_the_deposit_email_offers_paypal_wise_and_the_owners_bank_account_until_the_team_replaces_it(): void
    {
        config(['services.frontend.url' => 'https://toubkal-peaks.com']);
        $owner = config('services.payments.bank');
        $this->assertNotEmpty($owner['iban']);

        $html = (new BookingConfirmed($this->booking()))->render();
        $this->assertStringContainsString('paypal.me', $html);
        $this->assertStringContainsString('https://wise.com/pay/me/omara1819', $html);
        $this->assertStringContainsString('https://toubkal-peaks.com/brand/wise-qr.jpg', $html);
        // the owner's account is there from the start, IBAN written in groups of four
        $this->assertStringContainsString(Payments::spaced($owner['iban']), $html);
        $this->assertStringContainsString($owner['holder'], $html);
        $this->assertStringContainsString($owner['swift'], $html);

        Sanctum::actingAs(User::factory()->create());
        $this->putJson('/api/v1/admin/payments', ['wise_url' => 'https://wise.com/pay/me/omara1819', 'bank' => $this->bank()])->assertOk();

        $html = (new BookingConfirmed($this->booking()))->render();
        $this->assertStringContainsString('GB82 WEST 1234 5698 7654 32', $html);
        $this->assertStringContainsString('DEUTDEFF', $html);
        $this->assertStringContainsString('Jane Example', $html);
        $this->assertStringContainsString('Moroccan Dirham (MAD)', $html);
        // what the team saved replaces the owner's values
        $this->assertStringNotContainsString(Payments::spaced($owner['iban']), $html);
    }

    public function test_clearing_the_bank_fields_in_the_admin_switches_the_bank_transfer_off(): void
    {
        Sanctum::actingAs(User::factory()->create());
        $empty = ['bank' => '', 'holder' => '', 'currency' => '', 'iban' => '', 'swift' => ''];

        $this->getJson('/api/v1/admin/payments')->assertOk()->assertJsonPath('data.bank.iban', config('services.payments.bank.iban'));
        $this->putJson('/api/v1/admin/payments', ['wise_url' => '', 'bank' => $empty])->assertOk()->assertJsonPath('data.bank.iban', '');

        $html = (new BookingConfirmed($this->booking()))->render();
        $this->assertStringNotContainsString('IBAN', $html);
        $this->assertStringNotContainsString('wise.com', $html);
        $this->assertStringContainsString('paypal.me', $html);   // PayPal is always offered
    }

    public function test_the_bank_block_is_written_in_the_language_of_the_booking(): void
    {
        Setting::put('payments', ['wise_url' => '', 'bank' => $this->bank()]);

        foreach (['fr' => 'Titulaire du compte', 'es' => 'Titular de la cuenta', 'de' => 'Kontoinhaber'] as $locale => $label) {
            $html = (new BookingConfirmed($this->booking($locale)))->render();
            $this->assertStringContainsString($label, $html, $locale);
            $this->assertStringContainsString('GB82 WEST 1234 5698 7654 32', $html);
            $this->assertStringNotContainsString('wise.com', $html);   // an empty Wise link switches that option off
        }
    }

    public function test_the_admin_form_checks_the_values_and_normalises_the_iban(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $this->putJson('/api/v1/admin/payments', ['wise_url' => 'https://evil.example/pay', 'bank' => $this->bank()])->assertStatus(422)->assertJsonValidationErrors('wise_url');
        $this->putJson('/api/v1/admin/payments', ['wise_url' => '', 'bank' => $this->bank(['iban' => 'NOT AN IBAN'])])->assertStatus(422)->assertJsonValidationErrors('bank.iban');
        $this->putJson('/api/v1/admin/payments', ['wise_url' => '', 'bank' => $this->bank(['swift' => '123'])])->assertStatus(422)->assertJsonValidationErrors('bank.swift');

        $this->putJson('/api/v1/admin/payments', ['wise_url' => 'https://wise.com/pay/me/someone', 'bank' => $this->bank()])
            ->assertOk()->assertJsonPath('data.bank.iban', self::IBAN)->assertJsonPath('data.bank.swift', 'DEUTDEFF')->assertJsonPath('data.wise_url', 'https://wise.com/pay/me/someone');
        $this->getJson('/api/v1/admin/payments')->assertOk()->assertJsonPath('data.bank.holder', 'Jane Example');
    }

    public function test_incomplete_bank_details_are_never_shown_and_nothing_leaks_to_the_public_site(): void
    {
        Setting::put('payments', ['wise_url' => '', 'bank' => $this->bank(['holder' => ''])]);
        $this->assertNull(Payments::options()['bank']);

        Setting::put('payments', ['wise_url' => '', 'bank' => $this->bank()]);
        $public = $this->getJson('/api/v1/settings')->assertOk();
        $this->assertStringNotContainsString('GB82', $public->getContent());
        $this->assertStringNotContainsString(config('services.payments.bank.iban'), $public->getContent());
        $this->assertStringNotContainsString('payments', $public->getContent());

        // only the team can read or change them
        auth()->logout();
        $this->getJson('/api/v1/admin/payments')->assertStatus(401);
        $this->putJson('/api/v1/admin/payments', ['bank' => $this->bank()])->assertStatus(401);
    }
}
