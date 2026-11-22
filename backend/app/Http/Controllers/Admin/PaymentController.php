<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Support\Payments;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** The Wise link and the bank account shown to customers in the deposit email. Admin only: never sent to the public site. */
class PaymentController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(['data' => Payments::forAdmin()]);
    }

    public function update(Request $request): JsonResponse
    {
        $input = $request->all();
        // the IBAN and the BIC are written with spaces or in lower case: normalise before checking
        if (isset($input['bank']['iban'])) {
            $input['bank']['iban'] = strtoupper(preg_replace('/\s+/', '', (string) $input['bank']['iban']));
        }
        if (isset($input['bank']['swift'])) {
            $input['bank']['swift'] = strtoupper(preg_replace('/\s+/', '', (string) $input['bank']['swift']));
        }
        $request->merge($input);

        $data = $request->validate([
            'wise_url' => ['nullable', 'url:https', 'max:300', 'regex:~^https://(www\.)?wise\.com/~i'],
            'bank' => ['required', 'array'],
            'bank.bank' => ['nullable', 'string', 'max:120'],
            'bank.holder' => ['nullable', 'string', 'max:120'],
            'bank.currency' => ['nullable', 'string', 'max:60'],
            'bank.iban' => ['nullable', 'regex:/^[A-Z]{2}[0-9]{2}[A-Z0-9]{10,30}$/'],
            'bank.swift' => ['nullable', 'regex:/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/'],
        ], [
            'wise_url.regex' => 'Use the payment link from Wise (it starts with https://wise.com/).',
            'bank.iban.regex' => 'This does not look like an IBAN (two letters, two digits, then letters and digits).',
            'bank.swift.regex' => 'This does not look like a SWIFT/BIC code (8 or 11 letters and digits).',
        ]);

        $bank = collect($data['bank'])->map(fn ($v) => trim((string) $v))->all();
        Setting::put('payments', [
            'wise_url' => filled($data['wise_url'] ?? null) ? $data['wise_url'] : '',
            'bank' => $bank,
        ]);

        return response()->json(['data' => Payments::forAdmin()]);
    }
}
