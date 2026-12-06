import { sql } from "drizzle-orm";
import { integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const reefSubmissions = sqliteTable("reef_submissions", {
  id: text("id").primaryKey(),
  objectKey: text("object_key").notNull(),
  commonName: text("common_name").notNull(),
  scientificName: text("scientific_name").notNull(),
  notes: text("notes").notNull().default(""),
  status: text("status", { enum: ["pending", "approved"] }).notNull().default("pending"),
  submitterId: text("submitter_id").notNull(),
  submitterName: text("submitter_name").notNull().default("Field contributor"),
  approveVotes: integer("approve_votes").notNull().default(0),
  checkVotes: integer("check_votes").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const reefVotes = sqliteTable("reef_votes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  submissionId: text("submission_id").notNull().references(() => reefSubmissions.id, { onDelete: "cascade" }),
  voterId: text("voter_id").notNull(),
  vote: text("vote", { enum: ["approve", "check"] }).notNull(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, table => [uniqueIndex("idx_reef_votes_submission_voter").on(table.submissionId, table.voterId)]);
