CREATE TABLE `rooms` (
	`id` text PRIMARY KEY NOT NULL,
	`a` text NOT NULL,
	`b` text,
	`step` integer DEFAULT 0 NOT NULL,
	`expires` integer NOT NULL
);
