CREATE TABLE `reef_submissions` (
	`id` text PRIMARY KEY NOT NULL,
	`object_key` text NOT NULL,
	`common_name` text NOT NULL,
	`scientific_name` text NOT NULL,
	`notes` text DEFAULT '' NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`submitter_id` text NOT NULL,
	`submitter_name` text DEFAULT 'Field contributor' NOT NULL,
	`approve_votes` integer DEFAULT 0 NOT NULL,
	`check_votes` integer DEFAULT 0 NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE `reef_votes` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`submission_id` text NOT NULL,
	`voter_id` text NOT NULL,
	`vote` text NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`submission_id`) REFERENCES `reef_submissions`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_reef_votes_submission_voter` ON `reef_votes` (`submission_id`,`voter_id`);