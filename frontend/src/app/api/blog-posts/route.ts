import { forwardToBlogApi } from "@/lib/blog-gateway";

/** Publishes one new article (key: BLOG_API_KEY, checked by the API). An existing address is refused, never replaced. */
export const POST = (request: Request) => forwardToBlogApi(request, "/blog-posts");
