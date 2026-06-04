import { IsIn, IsOptional, IsString } from "class-validator";

export class CreateCategoryDto {
  @IsString()
  userId!: string;

  @IsString()
  name!: string;

  @IsOptional()
  @IsIn(["income", "expense"])
  type?: "income" | "expense";

  @IsOptional()
  @IsString()
  color?: string;

  @IsOptional()
  @IsString()
  icon?: string;
}
