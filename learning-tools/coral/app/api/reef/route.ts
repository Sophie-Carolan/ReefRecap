import { isOwner } from "@/lib/owner";
import { env } from "cloudflare:workers";
import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { reefSubmissions } from "@/db/schema";
import { corals } from "@/app/corals";

const MAX_BYTES = 10 * 1024 * 1024;
const publicRow = (row: typeof reefSubmissions.$inferSelect) => ({...row, objectKey: undefined, image: `/api/reef/${row.id}/image`});

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const review = url.searchParams.get("moderate") === "1" && isOwner(request);
    const db = getDb();
    const rows = review
      ? await db.select().from(reefSubmissions).orderBy(desc(reefSubmissions.createdAt)).limit(200)
      : await db.select().from(reefSubmissions).where(eq(reefSubmissions.status, url.searchParams.get("status") === "pending" ? "pending" : "approved")).orderBy(desc(reefSubmissions.createdAt)).limit(200);
    return Response.json({ submissions: rows.map(publicRow), reviewer: review });
  } catch (error) {
    console.error("reef list failed", error);
    return Response.json({ error: "The reef collection is temporarily unavailable." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    if (!env.BUCKET) throw new Error("R2 unavailable");
    const data = await request.formData();
    const file = data.get("photo");
    const scientificName = String(data.get("scientificName") || "").trim();
    const coral = corals.find(c => c.scientific === scientificName);
    if (!(file instanceof File) || !file.type.startsWith("image/")) return Response.json({ error: "Choose a coral image to upload." }, { status: 400 });
    if (file.size > MAX_BYTES) return Response.json({ error: "Please use an image smaller than 10 MB." }, { status: 400 });
    if (!coral) return Response.json({ error: "Choose a coral from the lecture list." }, { status: 400 });
    const id = crypto.randomUUID();
    const objectKey = `reef/${id}`;
    await env.BUCKET.put(objectKey, file.stream(), { httpMetadata: { contentType: file.type } });
    const submitterId = request.headers.get("oai-authenticated-user-id") || `anonymous-${id}`;
    const encodedName = request.headers.get("oai-authenticated-user-full-name");
    const submitterName = encodedName ? decodeURIComponent(encodedName) : (request.headers.get("oai-authenticated-user-email")?.split("@")[0] || "Field contributor");
    const [row] = await getDb().insert(reefSubmissions).values({id, objectKey, commonName: coral.common, scientificName: coral.scientific, notes: String(data.get("notes") || "").trim().slice(0,500), submitterId, submitterName}).returning();
    return Response.json({ submission: publicRow(row) }, { status: 201 });
  } catch (error) {
    console.error("reef upload failed", error);
    return Response.json({ error: "Upload failed. Your photo was not lost from your device—please try again." }, { status: 500 });
  }
}
