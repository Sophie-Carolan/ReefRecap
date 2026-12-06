CREATE TABLE `submission_reviews` (
	`id` text PRIMARY KEY NOT NULL,
	`submission_id` text NOT NULL,
	`reviewer_id` text NOT NULL,
	`reviewer_name` text,
	`decision` text NOT NULL,
	`reviewed_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_submission_reviews_submission_reviewer` ON `submission_reviews` (`submission_id`,`reviewer_id`);--> statement-breakpoint
CREATE INDEX `idx_submission_reviews_submission_decision` ON `submission_reviews` (`submission_id`,`decision`);