import { env } from "cloudflare:workers";
import { NextResponse } from "next/server";

export function resources() {
  if (!env.DB || !env.BUCKET) {
    throw new Error("The Bigger School storage bindings are unavailable.");
  }
  return { db: env.DB, bucket: env.BUCKET };
}

export function adminEmail() {
  return (env.ADMIN_EMAIL || "s.carolan1@newcastle.ac.uk").toLowerCase();
}

export function validSchoolDeletePassword(value: unknown) {
  const expected = env.SCHOOL_DELETE_PASSWORD;
  if (!expected || typeof value !== "string" || value.length !== expected.length) return false;
  let difference = 0;
  for (let index = 0; index < expected.length; index += 1) {
    difference |= expected.charCodeAt(index) ^ value.charCodeAt(index);
  }
  return difference === 0;
}

export function requestEmail(request: Request) {
  return request.headers.get("oai-authenticated-user-email")?.toLowerCase() ?? null;
}

export function requestUserId(request: Request) {
  return request.headers.get("oai-authenticated-user-id") ?? null;
}

export function requestUserName(request: Request) {
  const encoded = request.headers.get("oai-authenticated-user-full-name");
  if (!encoded) return requestEmail(request);
  try { return decodeURIComponent(encoded); } catch { return requestEmail(request); }
}

export function requestReviewerId(request: Request) {
  const value = request.headers.get("x-tme17-reviewer-id")?.trim() ?? "";
  return /^[a-zA-Z0-9-]{16,80}$/.test(value) ? value : null;
}

export function requireReviewerApi(request: Request) {
  if (!requestReviewerId(request)) {
    return NextResponse.json({ error: "This browser could not create an anonymous review identity. Refresh and try again." }, { status: 400 });
  }
  return null;
}

export function requireAdminApi(request: Request) {
  const email = requestEmail(request);
  if (!email) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  if (email !== adminEmail()) {
    return NextResponse.json({ error: "Instructor access only." }, { status: 403 });
  }
  return null;
}
