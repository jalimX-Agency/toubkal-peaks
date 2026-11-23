<?php

namespace App\Support;

use App\Models\Setting;

/**
 * How a customer can pay the deposit: PayPal (from .env), Wise (a payment link) and a bank transfer. The values start from
 * config/services.php (the owner's account) and the team can replace them in the admin (Settings > Payment options): what is
 * saved there is kept in the database and wins, and clearing the bank fields there switches the bank transfer off. The public
 * settings endpoint never sends them. A bank transfer is offered only when its details are complete.
 */
class Payments
{
    public const WISE_DEFAULT = 'https://wise.com/pay/me/omara1819';

    /** @return array{paypal_url: string, wise_url: ?string, bank: ?array{bank: string, holder: string, currency: string, iban: string, swift: string}} */
    public static function options(): array
    {
        $stored = (array) (Setting::query()->whereKey('payments')->value('value') ?? []);
        $wise = array_key_exists('wise_url', $stored) ? $stored['wise_url'] : (config('services.payments.wise_url') ?: self::WISE_DEFAULT);
        $bank = array_key_exists('bank', $stored) ? (array) $stored['bank'] : (array) config('services.payments.bank', []);

        $complete = collect(['bank', 'holder', 'iban'])->every(fn ($k) => filled($bank[$k] ?? null));

        return [
            'paypal_url' => rtrim((string) config('services.payments.paypal_url'), '/'),
            'wise_url' => filled($wise) ? (string) $wise : null,
            'bank' => $complete ? [
                'bank' => (string) $bank['bank'],
                'holder' => (string) $bank['holder'],
                'currency' => (string) ($bank['currency'] ?? ''),
                'iban' => self::spaced((string) $bank['iban']),
                'swift' => (string) ($bank['swift'] ?? ''),
            ] : null,
        ];
    }

    /** What the admin form shows and edits (the raw stored values, empty strings for the missing ones). */
    public static function forAdmin(): array
    {
        $stored = (array) (Setting::query()->whereKey('payments')->value('value') ?? []);
        $bank = array_key_exists('bank', $stored) ? (array) $stored['bank'] : (array) config('services.payments.bank', []);

        return [
            'paypal_url' => rtrim((string) config('services.payments.paypal_url'), '/'),
            'wise_url' => (string) (array_key_exists('wise_url', $stored) ? $stored['wise_url'] : (config('services.payments.wise_url') ?: self::WISE_DEFAULT)),
            'bank' => [
                'bank' => (string) ($bank['bank'] ?? ''),
                'holder' => (string) ($bank['holder'] ?? ''),
                'currency' => (string) ($bank['currency'] ?? ''),
                'iban' => (string) ($bank['iban'] ?? ''),
                'swift' => (string) ($bank['swift'] ?? ''),
            ],
        ];
    }

    /** IBAN in groups of four, as people read and copy it. */
    public static function spaced(string $iban): string
    {
        return trim(chunk_split(strtoupper(preg_replace('/\s+/', '', $iban)), 4, ' '));
    }
}
