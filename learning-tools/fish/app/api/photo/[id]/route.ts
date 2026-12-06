import { resources } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const { db, bucket } = resources();
  const row = await db
    .prepare("SELECT r2_key, content_type FROM submissions WHERE id = ? AND status = 'approved'")
    .bind(id)
    .first<{ r2_key: string; content_type: string }>();
  if (!row) return new Response("Not found", { status: 404 });
  const object = await bucket.get(row.r2_key);
  if (!object) return new Response("Not found", { status: 404 });
  return new Response(object.body, {
    headers: {
      "Content-Type": row.content_type,
      "Cache-Control": "public, max-age=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
