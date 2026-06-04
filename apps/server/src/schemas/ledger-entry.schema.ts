import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

export type LedgerEntryDocument = HydratedDocument<LedgerEntry>;

@Schema({
  timestamps: true
})
export class LedgerEntry {
  @Prop({ type: Types.ObjectId, required: true, index: true, ref: "User" })
  userId!: Types.ObjectId;

  @Prop({ enum: ["income", "expense"], required: true })
  type!: "income" | "expense";

  @Prop({ required: true })
  amount!: number;

  @Prop({ required: true })
  category!: string;

  @Prop({ default: "" })
  note!: string;

  @Prop({ required: true })
  occurredAt!: Date;

  @Prop({ default: "我" })
  memberName!: string;

  @Prop({ default: "家庭账本" })
  ledgerName!: string;
}

export const LedgerEntrySchema = SchemaFactory.createForClass(LedgerEntry);
