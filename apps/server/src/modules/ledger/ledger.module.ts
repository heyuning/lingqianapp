import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { CategoriesModule } from "../categories/categories.module";
import { LedgerController } from "./ledger.controller";
import { LedgerService } from "./ledger.service";
import { LedgerEntry, LedgerEntrySchema } from "../../schemas/ledger-entry.schema";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: LedgerEntry.name, schema: LedgerEntrySchema }
    ]),
    CategoriesModule
  ],
  controllers: [LedgerController],
  providers: [LedgerService]
})
export class LedgerModule {}
