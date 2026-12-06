import { resources } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const { db } = resources();
  const result = await db
    .prepare(
      `SELECT id, scientific_name, common_name, family, group_number, group_title,
              submitter_name, submitted_at
       FROM submissions WHERE status = 'approved'
       ORDER BY submitted_at DESC`,
    )
    .all();

  return Response.json(
    { photos: result.results.map((row) => ({ ...row, src: `/api/photo/${row.id}` })) },
    { headers: { "Cache-Control": "public, max-age=60" } },
  );
}
