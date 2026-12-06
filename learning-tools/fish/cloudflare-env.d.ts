declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    BUCKET?: R2Bucket;
    UPLOAD_CODE?: string;
    ADMIN_EMAIL?: string;
    SCHOOL_DELETE_PASSWORD?: string;
  }
}
