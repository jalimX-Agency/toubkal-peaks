"use client";

import { useRouter } from "next/navigation";
import { useActionState, useState, useTransition } from "react";
import { addBlogTopic, deleteBlogTopic, moveBlogTopic, setBlogTopicStatus } from "@/app/admin/actions";
import { Field, FormMessage, Submit } from "@/components/admin/form";
import type { ActionState, AdminBlogTopic } from "@/lib/admin/types";

const BADGE: Record<AdminBlogTopic["status"], { label: string; className: string }> = {
  planned: { label: "To come", className: "bg-imperial/10 text-imperial" },
  published: { label: "Published", className: "bg-atlas/10 text-atlas" },
  failed: { label: "Failed", className: "bg-sahara/10 text-sahara" },
  skipped: { label: "Skipped", className: "bg-muted/15 text-muted" },
};

const slugify = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 120);

/** Subjects of the weekly articles: add, reorder, skip or delete them, and read what the task reported. */
export function BlogCalendar({ topics }: { topics: AdminBlogTopic[] }) {
  const router = useRouter();
  const [busy, start] = useTransition();
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [state, action] = useActionState<ActionState, FormData>(addBlogTopic, { status: "idle" });
  const next = topics.find((t) => t.status === "planned")?.id;

  const run = (work: () => Promise<ActionState>) => start(async () => {
    const result = await work();
    setError(result.status === "error" ? result.message ?? "That did not work." : "");
    router.refresh();
  });
  const button = "rounded border border-line px-2.5 py-1 text-xs font-medium text-navy hover:bg-cream disabled:opacity-40";

  return (
    <div className="space-y-6">
      <form action={action} className="rounded-lg border border-line bg-white p-4 md:p-6">
        <h2 className="font-semibold text-navy">Add a subject</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label="Title" name="title" required value={title} onChange={(e) => setTitle(e.target.value)} state={state} placeholder="Imlil in winter: what to do" />
          <Field key={slugify(title)} label="Address" name="slug" required defaultValue={slugify(title)} state={state} hint="Part of the article's web address" />
          <Field label="Notes for the writer (optional)" name="notes" state={state} className="md:col-span-2" hint="The angle, the trips to link, anything to avoid" />
        </div>
        <div className="mt-4 flex items-center gap-3"><Submit pendingLabel="Adding…">Add to the calendar</Submit><FormMessage state={state} /></div>
      </form>

      {error && <p role="alert" className="text-sm font-medium text-sahara">{error}</p>}

      <ol className="divide-y divide-line rounded-lg border border-line bg-white" aria-busy={busy}>
        {topics.map((t) => (
          <li key={t.id} className={`px-4 py-3 ${t.id === next ? "bg-gold/5" : ""}`}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="min-w-0 flex-1 basis-64">
                <span className="block font-semibold text-navy">{t.title}</span>
                <span className="mono text-[0.7rem] text-muted" style={{ textTransform: "none" }}>/blog/{t.slug}</span>
              </span>
              {t.id === next && <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-semibold text-white">Next article</span>}
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${BADGE[t.status].className}`}>{BADGE[t.status].label}</span>
              <span className="flex gap-1.5">
                {t.status === "planned" && <>
                  <button type="button" className={button} disabled={busy} aria-label={`Move up: ${t.title}`} onClick={() => run(() => moveBlogTopic(t.id, "up"))}>↑</button>
                  <button type="button" className={button} disabled={busy} aria-label={`Move down: ${t.title}`} onClick={() => run(() => moveBlogTopic(t.id, "down"))}>↓</button>
                  <button type="button" className={button} disabled={busy} onClick={() => run(() => setBlogTopicStatus(t.id, "skipped"))}>Skip</button>
                </>}
                {(t.status === "failed" || t.status === "skipped") && <button type="button" className={button} disabled={busy} onClick={() => run(() => setBlogTopicStatus(t.id, "planned"))}>Plan again</button>}
                {t.status === "published"
                  ? <a className={button} href={`/blog/${t.slug}`} target="_blank" rel="noopener noreferrer">View</a>
                  : <button type="button" className={`${button} text-sahara`} disabled={busy} onClick={() => { if (window.confirm(`Delete "${t.title}" from the calendar?`)) run(() => deleteBlogTopic(t.id)); }}>Delete</button>}
              </span>
            </div>
            {t.notes && <p className="mt-1.5 max-w-3xl text-sm text-muted">{t.notes}</p>}
            {t.last_report && (
              <details className="mt-2 text-sm">
                <summary className="cursor-pointer font-medium text-navy">Report</summary>
                <pre className="mt-2 max-h-80 overflow-auto whitespace-pre-wrap rounded bg-cream p-3 text-xs text-ink">{t.last_report}</pre>
              </details>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
