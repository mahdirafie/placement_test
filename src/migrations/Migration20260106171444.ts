import { Migration } from '@mikro-orm/migrations';

export class Migration20260106171444 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table "notifications" alter column "status" type varchar(255) using ("status"::varchar(255));`);
    this.addSql(`alter table "notifications" alter column "status" set default 'PENDING';`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "notifications" alter column "status" type smallint using ("status"::smallint);`);
    this.addSql(`alter table "notifications" alter column "status" set default 0;`);
  }

}
