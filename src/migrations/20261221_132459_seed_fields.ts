import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_payload_jobs_log_task_slug" ADD VALUE 'syncPrices' BEFORE 'schedulePublish';
  ALTER TYPE "public"."enum_payload_jobs_log_task_slug" ADD VALUE 'purgeSubmissions' BEFORE 'schedulePublish';
  ALTER TYPE "public"."enum_payload_jobs_task_slug" ADD VALUE 'syncPrices' BEFORE 'schedulePublish';
  ALTER TYPE "public"."enum_payload_jobs_task_slug" ADD VALUE 'purgeSubmissions' BEFORE 'schedulePublish';
  CREATE TABLE "payload_jobs_stats" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"stats" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "products_sizes" ADD COLUMN "gtin" varchar;
  ALTER TABLE "products_sizes" ADD COLUMN "combination_id" numeric;
  ALTER TABLE "products_locales" ADD COLUMN "card_text" varchar;
  ALTER TABLE "_products_v_version_sizes" ADD COLUMN "gtin" varchar;
  ALTER TABLE "_products_v_version_sizes" ADD COLUMN "combination_id" numeric;
  ALTER TABLE "_products_v_locales" ADD COLUMN "version_card_text" varchar;
  ALTER TABLE "media" ADD COLUMN "pbs_image_id" numeric;
  ALTER TABLE "payload_jobs" ADD COLUMN "meta" jsonb;
  CREATE INDEX "media_pbs_image_id_idx" ON "media" USING btree ("pbs_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload_jobs_stats" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "payload_jobs_stats" CASCADE;
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  ALTER TABLE "payload_jobs_log" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_log_task_slug" USING "task_slug"::"public"."enum_payload_jobs_log_task_slug";
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE text;
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  ALTER TABLE "payload_jobs" ALTER COLUMN "task_slug" SET DATA TYPE "public"."enum_payload_jobs_task_slug" USING "task_slug"::"public"."enum_payload_jobs_task_slug";
  DROP INDEX "media_pbs_image_id_idx";
  ALTER TABLE "products_sizes" DROP COLUMN "gtin";
  ALTER TABLE "products_sizes" DROP COLUMN "combination_id";
  ALTER TABLE "products_locales" DROP COLUMN "card_text";
  ALTER TABLE "_products_v_version_sizes" DROP COLUMN "gtin";
  ALTER TABLE "_products_v_version_sizes" DROP COLUMN "combination_id";
  ALTER TABLE "_products_v_locales" DROP COLUMN "version_card_text";
  ALTER TABLE "media" DROP COLUMN "pbs_image_id";
  ALTER TABLE "payload_jobs" DROP COLUMN "meta";`)
}
