import { Migration } from '@mikro-orm/migrations';

export class Migration20260105155345 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "users" ("uid" serial primary key, "full_name" varchar(255) not null, "phone_number" varchar(255) not null);`);
    this.addSql(`alter table "users" add constraint "users_phone_number_unique" unique ("phone_number");`);

    this.addSql(`alter table "notifications" alter column "id" type text using ("id"::text);`);

    this.addSql(`alter table "notifications" drop column "recipient";`);

    this.addSql(`alter table "notifications" add column "recipient_uid" int not null, add column "sender_uid" int not null;`);
    this.addSql(`alter table "notifications" alter column "id" drop default;`);
    this.addSql(`alter table "notifications" alter column "id" type int using ("id"::int);`);
    this.addSql(`alter table "notifications" add constraint "notifications_recipient_uid_foreign" foreign key ("recipient_uid") references "users" ("uid") on update cascade;`);
    this.addSql(`alter table "notifications" add constraint "notifications_sender_uid_foreign" foreign key ("sender_uid") references "users" ("uid") on update cascade;`);
    this.addSql(`create sequence if not exists "notifications_id_seq";`);
    this.addSql(`select setval('notifications_id_seq', (select max("id") from "notifications"));`);
    this.addSql(`alter table "notifications" alter column "id" set default nextval('notifications_id_seq');`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "notifications" drop constraint "notifications_recipient_uid_foreign";`);

    this.addSql(`alter table "notifications" drop constraint "notifications_sender_uid_foreign";`);

    this.addSql(`drop table if exists "users" cascade;`);

    this.addSql(`alter table "notifications" drop column "recipient_uid", drop column "sender_uid";`);

    this.addSql(`alter table "notifications" add column "recipient" varchar(255) not null;`);
    this.addSql(`alter table "notifications" alter column "id" drop default;`);
    this.addSql(`alter table "notifications" alter column "id" type uuid using ("id"::text::uuid);`);
    this.addSql(`alter table "notifications" alter column "id" set default gen_random_uuid();`);
  }

}
