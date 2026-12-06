import { env } from "cloudflare:workers";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { reefSubmissions } from "@/db/schema";

export async function GET(_: Request, { params }: { params: Promise<{id:string}> }) {
  const {id} = await params;
  const [row] = await getDb().select().from(reefSubmissions).where(eq(reefSubmissions.id,id)).limit(1);
  if (!row || !env.BUCKET) return new Response("Not found", {status:404});
  const object = await env.BUCKET.get(row.objectKey);
  if (!object) return new Response("Not found", {status:404});
  return new Response(object.body, {headers:{"content-type":object.httpMetadata?.contentType || "image/jpeg","cache-control":"public, max-age=3600"}});
}
