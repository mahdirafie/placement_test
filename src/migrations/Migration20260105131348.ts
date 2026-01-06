import { Migration } from '@mikro-orm/migrations';

export class Migration20260105131348 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "notifications" ("id" uuid not null default gen_random_uuid(), "channel" text check ("channel" in ('SMS', 'IN_APP', 'PUSH')) not null, "recipient" varchar(255) not null, "payload" jsonb not null, "status" text check ("status" in ('PENDING', 'SENT', 'FAILED')) not null default 'PENDING', "error_message" varchar(255) null, "created_at" timestamptz not null, "sent_at" timestamptz null, constraint "notifications_pkey" primary key ("id"));`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "notifications" cascade;`);
  }

}
