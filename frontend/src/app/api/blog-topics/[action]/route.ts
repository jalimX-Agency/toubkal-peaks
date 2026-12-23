import { forwardToBlogApi } from "@/lib/blog-gateway";

type Context = { params: Promise<{ action: string }> };

const missing = () => Response.json({ error: "Not found" }, { status: 404 });

/** The next planned topic: GET /api/blog-topics/next */
export async function GET(request: Request, { params }: Context) {
  return (await params).action === "next" ? forwardToBlogApi(request, "/blog-topics/next") : missing();
}

/** What the writing task did with a topic: POST /api/blog-topics/report */
export async function POST(request: Request, { params }: Context) {
  return (await params).action === "report" ? forwardToBlogApi(request, "/blog-topics/report") : missing();
}
