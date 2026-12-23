import { ORIGIN_HEADERS } from "@/lib/origin";

/** The publishing API lives next to /api/v1 on the API host. */
const API_ROOT = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1").replace(/\/v1\/?$/, "");
const MAX_BYTES = 2_000_000;

const reply = (body: unknown, status: number) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/**
 * Passes a call of the weekly writing task to the API. The task runs in the cloud, and the API host's firewall refuses
 * unknown servers: this website is the one it lets through. The key is checked by the API, never here, and never logged.
 */
export async function forwardToBlogApi(request: Request, path: string): Promise<Response> {
  const authorization = request.headers.get("authorization") ?? "";
  if (!/^Bearer \S{32,}$/.test(authorization)) return reply({ error: "Unauthorized" }, 401);

  const body = request.method === "GET" ? undefined : await request.text();
  if (body && body.length > MAX_BYTES) return reply({ error: "Body too large" }, 413);

  let res: Response;
  try {
    res = await fetch(`${API_ROOT}${path}`, {
      method: request.method,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "User-Agent": "ToubkalPeaksWeb/1.0 (+https://toubkal-peaks.com)",
        ...ORIGIN_HEADERS,
        Authorization: authorization,
      },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });
  } catch {
    return reply({ error: "The API did not answer. Check whether the article exists before sending it again." }, 504);
  }
  if (!(res.headers.get("content-type") ?? "").includes("json")) return reply({ error: "The API host's security check refused the request. Try again in a few minutes." }, 502);
  return reply(await res.json(), res.status);
}
