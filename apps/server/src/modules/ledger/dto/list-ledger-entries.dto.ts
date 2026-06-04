import { IsOptional, IsString } from "class-validator";

export class ListLedgerEntriesDto {
  @IsString()
  userId!: string;

  @IsOptional()
  @IsString()
  month?: string;
}
