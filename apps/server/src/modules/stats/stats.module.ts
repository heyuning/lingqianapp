import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { LedgerEntry, LedgerEntrySchema } from "../../schemas/ledger-entry.schema";
import { Category, CategorySchema } from "../../schemas/category.schema";
import { StatsController } from "./stats.controller";
import { StatsService } from "./stats.service";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: LedgerEntry.name, schema: LedgerEntrySchema },
      { name: Category.name, schema: CategorySchema }
    ])
  ],
  controllers: [StatsController],
  providers: [StatsService]
})
export class StatsModule {}
