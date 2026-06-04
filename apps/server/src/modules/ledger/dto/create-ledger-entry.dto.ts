import { IsDateString, IsIn, IsNumber, IsOptional, IsString, Min } from "class-validator";

export class CreateLedgerEntryDto {
  @IsString()
  userId!: string;

  @IsIn(["income", "expense"])
  type!: "income" | "expense";

  @IsNumber()
  @Min(0.01)
  amount!: number;

  @IsString()
  category!: string;

  @IsOptional()
  @IsString()
  note?: string;

  @IsDateString()
  occurredAt!: string;

  @IsOptional()
  @IsString()
  memberName?: string;

  @IsOptional()
  @IsString()
  ledgerName?: string;
}
