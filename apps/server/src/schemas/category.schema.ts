import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

export type CategoryDocument = HydratedDocument<Category>;

@Schema({
  timestamps: true
})
export class Category {
  @Prop({ type: Types.ObjectId, required: true, index: true, ref: "User" })
  userId!: Types.ObjectId;

  @Prop({ required: true })
  name!: string;

  @Prop({ default: "expense", enum: ["income", "expense"] })
  type!: "income" | "expense";

  @Prop({ default: "custom", enum: ["system", "custom"] })
  source!: "system" | "custom";

  @Prop({ default: "#D97706" })
  color!: string;

  @Prop({ default: "tag" })
  icon!: string;
}

export const CategorySchema = SchemaFactory.createForClass(Category);
