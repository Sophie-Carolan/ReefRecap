import { matchScientific } from "@/lib/fish";
import { resources } from "@/lib/server";

export const dynamic = "force-dynamic";

const accepted = new Set(["image/jpeg", "image/png", "image/webp"]);
const maxFiles = 20;
const maxBytes = 6 * 1024 * 1024;

export async function POST(request: Request) {
  const form = await request.formData();
  const files = form.getAll("photos").filter((value): value is File => value instanceof File);
  if (!files.length || files.length > maxFiles) {
    return Response.json({ error: `Choose between 1 and ${maxFiles} photos.` }, { status: 400 });
  }
  let names: string[] = [];
  try {
    names = JSON.parse(String(form.get("scientificNames") || "[]"));
  } catch {
    return Response.json({ error: "The species list could not be read." }, { status: 400 });
  }
  if (names.length !== files.length) {
    return Response.json({ error: "Each photo needs a scientific name." }, { status: 400 });
  }

  const matches = names.map(matchScientific);
  if (matches.some((item) => !item)) {
    return Response.json({ error: "One or more scientific names are not on the lecture target list." }, { status: 400 });
  }
  for (const file of files) {
    if (!accepted.has(file.type) || file.size > maxBytes) {
      return Response.json(
        { error: `${file.name} must be a JPEG, PNG or WebP no larger than 6 MB.` },
        { status: 400 },
      );
    }
  }

  const { db, bucket } = resources();
  const submitter = String(form.get("submitterName") || "").trim().slice(0, 80) || null;
  const submittedAt = new Date().toISOString();
  const stored: string[] = [];
  const statements: D1PreparedStatement[] = [];

  try {
    for (let index = 0; index < files.length; index++) {
      const file = files[index];
      const item = matches[index]!;
      const id = crypto.randomUUID();
      const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
      const key = `submissions/${id}.${ext}`;
      await bucket.put(key, file.stream(), { httpMetadata: { contentType: file.type } });
      stored.push(key);
      statements.push(
        db.prepare(
          `INSERT INTO submissions
           (id, r2_key, original_filename, content_type, byte_size, scientific_name,
            common_name, family, group_number, group_title, submitter_name, submitted_at, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
        ).bind(
          id,
          key,
          file.name,
          file.type,
          file.size,
          item.scientific,
          item.common,
          item.family,
          item.group,
          item.groupTitle,
          submitter,
          submittedAt,
        ),
      );
    }
    await db.batch(statements);
  } catch (error) {
    await Promise.all(stored.map((key) => bucket.delete(key)));
    console.error(error);
    return Response.json({ error: "The upload could not be saved. Please try again." }, { status: 500 });
  }

  return Response.json({ ok: true, count: files.length });
}
