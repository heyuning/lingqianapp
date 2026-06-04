import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type UserDocument = HydratedDocument<User>;

@Schema({
  timestamps: true
})
export class User {
  @Prop({ required: true, unique: true, index: true })
  openId!: string;

  @Prop({ default: "" })
  unionId!: string;

  @Prop({ default: "WeChat User" })
  nickname!: string;

  @Prop({ default: "" })
  avatarUrl!: string;

  @Prop({ default: Date.now })
  lastLoginAt!: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
