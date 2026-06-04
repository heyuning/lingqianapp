import { IsMongoId } from "class-validator";

export class SummaryQueryDto {
  @IsMongoId()
  userId!: string;
}
