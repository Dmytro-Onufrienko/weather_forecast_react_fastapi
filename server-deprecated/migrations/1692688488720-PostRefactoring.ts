import { MigrationInterface, QueryRunner } from "typeorm"

export class PostRefactoring1692688488720 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `DROP TABLE "forecast`,
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "forecast" RENAME COLUMN "openWeatherForecastData" TO "weatherForecast"`,
        )
    }
}
