import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DELETE FROM "payload_jobs_log" WHERE "task_slug" = 'purgeSubmissions';
  DELETE FROM "payload_jobs" WHERE "task_slug" = 'purgeSubmissions';
  ALTER TABLE "pages_blocks_contact_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_contact_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "submissions" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_contact_form" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_form" CASCADE;
  DROP TABLE "submissions" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_submissions_fk";
  
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'syncPrices', 'schedulePublish');
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_log_task_slug" USING "task_slug"::"public"."enum_payload_jobs_log_task_slug";
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'syncPrices', 'schedulePublish');
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_task_slug" USING "task_slug"::"public"."enum_payload_jobs_task_slug";
  DROP INDEX "payload_locked_documents_rels_submissions_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "submissions_id";
  ALTER TABLE "site_settings" DROP COLUMN "notification_email";
  ALTER TABLE "site_settings" DROP COLUMN "submission_retention_months";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "buttons_send";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_name";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_email";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_phone";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_subject";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_message";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_message_optional";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_company";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_vat_number";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_activity";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_country";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_consent";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_success";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_error";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_required";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_invalid_email";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "forms_too_many";
  DROP TYPE "public"."enum_pages_blocks_contact_form_form";
  DROP TYPE "public"."enum__pages_v_blocks_contact_form_form";
  DROP TYPE "public"."enum_submissions_type";
  DROP TYPE "public"."enum_submissions_status";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_contact_form_form" AS ENUM('contact', 'pro');
  CREATE TYPE "public"."enum__pages_v_blocks_contact_form_form" AS ENUM('contact', 'pro');
  CREATE TYPE "public"."enum_submissions_type" AS ENUM('contact', 'pro');
  CREATE TYPE "public"."enum_submissions_status" AS ENUM('new', 'in-progress', 'done');
  ALTER TYPE "public"."enum_payload_jobs_log_task_slug" ADD VALUE 'purgeSubmissions' BEFORE 'schedulePublish';
  ALTER TYPE "public"."enum_payload_jobs_task_slug" ADD VALUE 'purgeSubmissions' BEFORE 'schedulePublish';
  CREATE TABLE "pages_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"form" "enum_pages_blocks_contact_form_form" DEFAULT 'contact',
  	"show_contact_card" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"form" "enum__pages_v_blocks_contact_form_form" DEFAULT 'contact',
  	"show_contact_card" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum_submissions_type" NOT NULL,
  	"status" "enum_submissions_status" DEFAULT 'new',
  	"locale" varchar,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"subject" varchar,
  	"company" varchar,
  	"vat_number" varchar,
  	"activity" varchar,
  	"country" varchar,
  	"message" varchar,
  	"page_url" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "submissions_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "notification_email" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "submission_retention_months" numeric DEFAULT 36;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "buttons_send" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_name" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_email" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_phone" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_subject" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_message" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_message_optional" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_company" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_vat_number" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_activity" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_country" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_consent" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_success" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_error" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_required" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_invalid_email" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "forms_too_many" varchar;
  ALTER TABLE "pages_blocks_contact_form" ADD CONSTRAINT "pages_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD CONSTRAINT "_pages_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_contact_form_order_idx" ON "pages_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_form_parent_id_idx" ON "pages_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_form_path_idx" ON "pages_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_form_locale_idx" ON "pages_blocks_contact_form" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_contact_form_order_idx" ON "_pages_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_form_parent_id_idx" ON "_pages_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_form_path_idx" ON "_pages_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_form_locale_idx" ON "_pages_v_blocks_contact_form" USING btree ("_locale");
  CREATE INDEX "submissions_updated_at_idx" ON "submissions" USING btree ("updated_at");
  CREATE INDEX "submissions_created_at_idx" ON "submissions" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_submissions_fk" FOREIGN KEY ("submissions_id") REFERENCES "public"."submissions"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("submissions_id");`)
}
