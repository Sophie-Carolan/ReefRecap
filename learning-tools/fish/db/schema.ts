import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const submissions = sqliteTable(
  "submissions",
  {
    id: text("id").primaryKey(),
    r2Key: text("r2_key").notNull(),
    originalFilename: text("original_filename").notNull(),
    contentType: text("content_type").notNull(),
    byteSize: integer("byte_size").notNull(),
    scientificName: text("scientific_name").notNull(),
    commonName: text("common_name").notNull(),
    family: text("family").notNull(),
    groupNumber: integer("group_number").notNull(),
    groupTitle: text("group_title").notNull(),
    submitterName: text("submitter_name"),
    submittedAt: text("submitted_at").notNull(),
    status: text("status", { enum: ["pending", "approved", "rejected"] }).notNull(),
    reviewedAt: text("reviewed_at"),
    reviewerEmail: text("reviewer_email"),
  },
  (table) => [
    index("idx_submissions_status_submitted_at").on(table.status, table.submittedAt),
    index("idx_submissions_scientific_status").on(table.scientificName, table.status),
  ],
);

export const submissionReviews = sqliteTable(
  "submission_reviews",
  {
    id: text("id").primaryKey(),
    submissionId: text("submission_id").notNull(),
    reviewerId: text("reviewer_id").notNull(),
    reviewerName: text("reviewer_name"),
    decision: text("decision", { enum: ["approve", "reject"] }).notNull(),
    reviewedAt: text("reviewed_at").notNull(),
  },
  (table) => [
    uniqueIndex("idx_submission_reviews_submission_reviewer").on(table.submissionId, table.reviewerId),
    index("idx_submission_reviews_submission_decision").on(table.submissionId, table.decision),
  ],
);
