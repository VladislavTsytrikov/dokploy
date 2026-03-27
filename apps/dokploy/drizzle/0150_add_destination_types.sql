ALTER TABLE "destination" ADD COLUMN "destinationType" text DEFAULT 's3' NOT NULL;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "host" text;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "port" integer;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "username" text;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "password" text;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "basePath" text;