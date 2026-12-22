import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_contact_cta_target" AS ENUM('contact', 'pro');
  CREATE TYPE "public"."enum__pages_v_blocks_contact_cta_target" AS ENUM('contact', 'pro');
  CREATE TABLE "pages_blocks_contact_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"target" "enum_pages_blocks_contact_cta_target" DEFAULT 'contact',
  	"button_label" varchar,
  	"show_contact_card" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"target" "enum__pages_v_blocks_contact_cta_target" DEFAULT 'contact',
  	"button_label" varchar,
  	"show_contact_card" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "site_settings_locales" ADD COLUMN "shop_contact_path" varchar DEFAULT '/fr/contactez-nous';
  ALTER TABLE "site_settings_locales" ADD COLUMN "pro_signup_path" varchar DEFAULT '/fr/module/pbspro/inscriptionpro?back=my-account';
  ALTER TABLE "ui_strings_locales" ADD COLUMN "buttons_contact_shop" varchar;
  ALTER TABLE "ui_strings_locales" ADD COLUMN "buttons_create_pro_account" varchar;
  ALTER TABLE "pages_blocks_contact_cta" ADD CONSTRAINT "pages_blocks_contact_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_cta" ADD CONSTRAINT "_pages_v_blocks_contact_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_contact_cta_order_idx" ON "pages_blocks_contact_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_cta_parent_id_idx" ON "pages_blocks_contact_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_cta_path_idx" ON "pages_blocks_contact_cta" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_cta_locale_idx" ON "pages_blocks_contact_cta" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_contact_cta_order_idx" ON "_pages_v_blocks_contact_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_cta_parent_id_idx" ON "_pages_v_blocks_contact_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_cta_path_idx" ON "_pages_v_blocks_contact_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_cta_locale_idx" ON "_pages_v_blocks_contact_cta" USING btree ("_locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_contact_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_cta" CASCADE;
  ALTER TABLE "site_settings_locales" DROP COLUMN "shop_contact_path";
  ALTER TABLE "site_settings_locales" DROP COLUMN "pro_signup_path";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "buttons_contact_shop";
  ALTER TABLE "ui_strings_locales" DROP COLUMN "buttons_create_pro_account";
  DROP TYPE "public"."enum_pages_blocks_contact_cta_target";
  DROP TYPE "public"."enum__pages_v_blocks_contact_cta_target";`)
}
