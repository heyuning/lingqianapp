import { Controller, Get, Query } from "@nestjs/common";

import { SummaryQueryDto } from "./dto/summary-query.dto";
import { StatsService } from "./stats.service";

@Controller("stats")
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get("summary")
  getSummary(@Query() query: SummaryQueryDto) {
    return this.statsService.getSummary(query.userId);
  }
}
