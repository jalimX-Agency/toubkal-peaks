<x-email.layout :title="__('emails.confirmed.title', ['name' => $booking->first_name])" :preheader="$deposit ? __('emails.confirmed.preheader', ['deposit' => $deposit]) : __('emails.confirmed.eyebrow')" :eyebrow="__('emails.confirmed.eyebrow')" :lang="app()->getLocale()">
    @if ($deposit)
        <p style="margin:0;">{{ __('emails.confirmed.intro', ['deposit' => $deposit]) }}</p>

        <x-email.button :href="$depositUrl">{{ __('emails.confirmed.button', ['deposit' => $deposit]) }}</x-email.button>

        @if ($payments['wise_url'])
            <p style="margin:6px 0 0; font-family:Georgia, serif; font-size:17px; color:#022e55;">{{ __('emails.confirmed.wise_title') }}</p>
            <x-email.button :href="$payments['wise_url']" :outline="true">{{ __('emails.confirmed.wise_button', ['deposit' => $deposit]) }}</x-email.button>
            <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 6px;">
                <tr>
                    @if ($payments['wise_qr'])
                        <td style="padding:0 16px 0 0; vertical-align:middle;">
                            <a href="{{ $payments['wise_url'] }}" target="_blank"><img src="{{ $payments['wise_qr'] }}" width="120" height="120" alt="Wise" style="display:block; border:0; border-radius:8px;"></a>
                        </td>
                    @endif
                    <td style="vertical-align:middle; font-size:14px; color:#5b6779;">{{ __('emails.confirmed.wise_note', ['reference' => $booking->reference]) }}</td>
                </tr>
            </table>
        @endif

        @if ($payments['bank'])
            <p style="margin:22px 0 0; font-family:Georgia, serif; font-size:17px; color:#022e55;">{{ __('emails.confirmed.bank_title') }}</p>
            <p style="margin:6px 0 0; font-size:14px; color:#5b6779;">{{ __('emails.confirmed.bank_intro', ['reference' => $booking->reference]) }}</p>
            <x-email.details :rows="[
                __('emails.confirmed.bank_labels.bank') => $payments['bank']['bank'],
                __('emails.confirmed.bank_labels.holder') => $payments['bank']['holder'],
                __('emails.confirmed.bank_labels.currency') => $payments['bank']['currency'],
                __('emails.confirmed.bank_labels.iban') => $payments['bank']['iban'],
                __('emails.confirmed.bank_labels.swift') => $payments['bank']['swift'],
            ]" />
            <p style="margin:0 0 6px; font-size:13px; color:#5b6779;">{{ __('emails.confirmed.bank_note') }}</p>
        @endif

        <p style="margin:18px 0 0; font-size:14px; color:#5b6779;">{{ __('emails.confirmed.note', ['reference' => $booking->reference]) }}</p>
    @else
        <p style="margin:0;">{{ __('emails.confirmed.intro_no_deposit') }}</p>
    @endif

    <x-email.details :rows="$rows" />

    <p style="margin:0; font-size:15px; color:#5b6779;">@if ($deposit){{ __('emails.confirmed.other') }} @endif{{ __('emails.questions') }}</p>
    <p style="margin:18px 0 0; font-family:Georgia, serif; font-size:16px; color:#bc7625;">{{ __('emails.team') }}</p>
</x-email.layout>
