import { Body, Controller, Get, Post, Query } from "@nestjs/common";

import { CreateLedgerEntryDto } from "./dto/create-ledger-entry.dto";
import { ListLedgerEntriesDto } from "./dto/list-ledger-entries.dto";
import { LedgerService } from "./ledger.service";

@Controller("ledger")
export class LedgerController {
  constructor(private readonly ledgerService: LedgerService) {}

  @Get("entries")
  list(@Query() query: ListLedgerEntriesDto) {
    return this.ledgerService.listEntries(query.userId, query.month);
  }

  @Post("entries")
  create(@Body() body: CreateLedgerEntryDto) {
    return this.ledgerService.createEntry(body);
  }
}
