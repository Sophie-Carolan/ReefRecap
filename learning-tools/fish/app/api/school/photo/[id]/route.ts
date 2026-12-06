import { resources, requireAdminApi } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const authError = requireAdminApi(request);
  if (authError) return authError;
  const { id } = await context.params;
  const { db, bucket } = resources();
  const row = await db.prepare("SELECT r2_key FROM submissions WHERE id = ? AND status = 'approved'").bind(id).first<{ r2_key: string }>();
  if (!row) return Response.json({ error: "Photograph not found." }, { status: 404 });

  await db.batch([
    db.prepare("DELETE FROM submission_reviews WHERE submission_id = ?").bind(id),
    db.prepare("DELETE FROM submissions WHERE id = ?").bind(id),
  ]);
  await bucket.delete(row.r2_key);
  return Response.json({ ok: true });
}
