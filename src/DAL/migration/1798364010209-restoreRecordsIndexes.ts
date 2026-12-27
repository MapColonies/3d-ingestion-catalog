import { MigrationInterface, QueryRunner } from 'typeorm';

export class restoreRecordsIndexes1798364010209 implements MigrationInterface {
  name = 'restoreRecordsIndexes1798364010209';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "records_fts_gin_idx"`);
    await queryRunner.query(`CREATE INDEX "records_fts_gin_idx" ON "records" USING GIN ("anytext_tsvector")`);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "records_wkb_geometry_idx" ON "records" USING GiST ("wkb_geometry")`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "records_fts_gin_idx"`);
    await queryRunner.query(`CREATE INDEX "records_fts_gin_idx" ON "records" ("anytext_tsvector")`);
  }
}
