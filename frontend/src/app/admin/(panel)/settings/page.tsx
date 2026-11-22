import type { Metadata } from "next";
import { PaymentOptionsForm } from "@/components/admin/PaymentOptionsForm";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { PageHeader } from "@/components/admin/ui";
import { adminApi } from "@/lib/admin/api";
import type { PaymentOptions } from "@/lib/admin/types";

// Admin pages read the API for the signed-in member on every visit: no instant (prerendered) navigation.
export const instant = false;

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const [{ data }, { data: payments }] = await Promise.all([
    adminApi<{ data: { copy_protection: boolean } }>("/settings"),
    adminApi<{ data: PaymentOptions }>("/payments"),
  ]);
  return (
    <>
      <PageHeader title="Settings" subtitle="Options of the public website and the ways customers pay." />
      <div className="max-w-3xl space-y-4 p-4 md:p-8">
        <SettingsForm copyProtection={data.copy_protection} />
        <PaymentOptionsForm payments={payments} />
      </div>
    </>
  );
}
