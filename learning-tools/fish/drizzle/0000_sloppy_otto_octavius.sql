CREATE TABLE `submissions` (
	`id` text PRIMARY KEY NOT NULL,
	`r2_key` text NOT NULL,
	`original_filename` text NOT NULL,
	`content_type` text NOT NULL,
	`byte_size` integer NOT NULL,
	`scientific_name` text NOT NULL,
	`common_name` text NOT NULL,
	`family` text NOT NULL,
	`group_number` integer NOT NULL,
	`group_title` text NOT NULL,
	`submitter_name` text,
	`submitted_at` text NOT NULL,
	`status` text NOT NULL,
	`reviewed_at` text,
	`reviewer_email` text
);
