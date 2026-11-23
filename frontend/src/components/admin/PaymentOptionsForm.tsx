"use client";

import { useActionState } from "react";
import { savePayments } from "@/app/admin/actions";
import { Field, FormMessage, Submit } from "@/components/admin/form";
import type { ActionState, PaymentOptions } from "@/lib/admin/types";

/**
 * How customers pay their deposit, shown in the confirmation email next to PayPal: a Wise link and the bank account.
 * Saved in the database (never in the code) and never sent to the public website.
 */
export function PaymentOptionsForm({ payments }: { payments: PaymentOptions }) {
  const [state, action] = useActionState<ActionState, FormData>(savePayments, { status: "idle" });
  const complete = Boolean(payments.bank.bank && payments.bank.holder && payments.bank.iban);

  return (
    <form action={action} className="rounded-lg border border-line bg-white p-4 md:p-6">
      <h2 className="font-semibold text-navy">Payment options</h2>
      <p className="mt-1 text-sm text-muted">
        The confirmation email sends the customer these ways to pay the deposit. PayPal is always offered
        (<span className="mono" style={{ textTransform: "none" }}>{payments.paypal_url}</span>, set on the server).
      </p>

      <div className="mt-5 space-y-4">
        <Field label="Wise payment link" name="wise_url" type="url" defaultValue={payments.wise_url} state={state}
          placeholder="https://wise.com/pay/me/..." hint="Leave empty to stop offering Wise. The QR code in the email is the one of the current link." />

        <fieldset className="rounded-md border border-line p-4">
          <legend className="px-1 text-sm font-semibold text-navy">Bank transfer</legend>
          <p className="mb-3 text-xs text-muted">These are the account details sent to customers now. Saving other values replaces them; empty the fields and save to stop offering the bank transfer.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Bank" name="bank_bank" defaultValue={payments.bank.bank} state={state} />
            <Field label="Account holder" name="bank_holder" defaultValue={payments.bank.holder} state={state} />
            <Field label="Account currency" name="bank_currency" defaultValue={payments.bank.currency} state={state} placeholder="Moroccan Dirham (MAD)" />
            <Field label="SWIFT / BIC" name="bank_swift" defaultValue={payments.bank.swift} state={state} autoCapitalize="characters" />
            <Field label="IBAN" name="bank_iban" defaultValue={payments.bank.iban} state={state} className="sm:col-span-2" autoCapitalize="characters" spellCheck={false} />
          </div>
          <p className={`mt-3 text-xs ${complete ? "text-atlas" : "text-muted"}`}>
            {complete
              ? "The bank transfer is offered in the confirmation email."
              : "The bank transfer is offered only when the bank, the account holder and the IBAN are filled in."}
          </p>
        </fieldset>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <Submit>Save payment options</Submit>
        <FormMessage state={state} />
      </div>
    </form>
  );
}
