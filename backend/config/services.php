<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    // Cloudflare Turnstile (booking forms): off until the secret key is set in .env.
    'turnstile' => [
        'secret' => env('TURNSTILE_SECRET'),
    ],

    // Next.js website: its cache is refreshed when content changes (App\Support\FrontendCache).
    'frontend' => [
        'url' => env('FRONTEND_URL'),
        'revalidate_secret' => env('REVALIDATE_SECRET'),
    ],

    // Publishing API for blog articles (POST /api/blog-posts): off until a key of 32+ characters is set.
    'blog' => [
        'key' => env('BLOG_API_KEY'),
    ],

    // Deposits are paid by PayPal, Wise or bank transfer; the amount is set per booking by the team when it confirms.
    // The Wise link and the bank account can be edited in the admin (Settings > Payment options, see App\Support\Payments):
    // what is saved there replaces these values, which the owner gave for the deposit email (BANK_* in .env override them).
    'payments' => [
        'paypal_url' => env('PAYPAL_URL', 'https://paypal.me/OmarAitlmouden'),
        'wise_url' => env('WISE_URL'),
        'bank' => [
            'bank' => env('BANK_NAME', 'Société Générale & Saham Maroc'),
            'holder' => env('BANK_HOLDER', 'OMAR AIT LMOUDEN'),
            'currency' => env('BANK_CURRENCY', 'Moroccan Dirham (MAD)'),
            'iban' => env('BANK_IBAN', 'MA64022450000384002886031553'),
            'swift' => env('BANK_SWIFT', 'SGMBMAMC'),
        ],
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

];
