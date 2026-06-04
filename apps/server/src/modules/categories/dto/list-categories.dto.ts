import { IsIn, IsOptional, IsString } from "class-validator";

export class ListCategoriesDto {
  @IsString()
  userId!: string;

  @IsOptional()
  @IsIn(["income", "expense"])
  type?: "income" | "expense";
}
