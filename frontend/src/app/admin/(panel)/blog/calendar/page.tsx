import type { Metadata } from "next";
import Link from "next/link";
import { BlogCalendar } from "@/components/admin/BlogCalendar";
import { PageHeader } from "@/components/admin/ui";
import { adminApi } from "@/lib/admin/api";
import type { AdminBlogTopic } from "@/lib/admin/types";

export const instant = false;

export const metadata: Metadata = { title: "Blog calendar" };

export default async function BlogCalendarPage() {
  const { data: topics } = await adminApi<{ data: AdminBlogTopic[] }>("/blog-topics");
  const planned = topics.filter((t) => t.status === "planned").length;
  const published = topics.filter((t) => t.status === "published").length;

  return (
    <>
      <PageHeader title="Blog calendar" subtitle={`${planned} subjects to come, ${published} published. The weekly task writes the first one on the list.`}
        actions={<Link href="/admin/blog" className="rounded-md border border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy">Articles</Link>} />
      <div className="p-4 md:p-8"><BlogCalendar topics={topics} /></div>
    </>
  );
}
