import { Migration } from '@mikro-orm/migrations';

export class Migration20260106171157 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "notifications" ("id" serial primary key, "recipient_uid" int not null, "message" text not null, "channel" smallint not null, "is_read" boolean not null default false, "created_at" timestamptz not null, "status" smallint not null default 0);`);

    this.addSql(`alter table "notifications" add constraint "notifications_recipient_uid_foreign" foreign key ("recipient_uid") references "users" ("uid") on update cascade;`);

    this.addSql(`alter table "users" add column "push_token" varchar(255) null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "notifications" cascade;`);

    this.addSql(`alter table "users" drop column "push_token";`);
  }

}
