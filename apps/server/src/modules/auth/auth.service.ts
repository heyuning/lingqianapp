import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { InjectModel } from "@nestjs/mongoose";
import jwt from "jsonwebtoken";
import { Model } from "mongoose";

import { User, UserDocument } from "../../schemas/user.schema";
import { WechatService } from "./wechat.service";

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    private readonly configService: ConfigService,
    private readonly wechatService: WechatService
  ) {}

  async loginWithWechat(code: string) {
    const session = await this.wechatService.getSession(code);

    const user = await this.userModel.findOneAndUpdate(
      { openId: session.openid },
      {
        $set: {
          unionId: session.unionid || "",
          lastLoginAt: new Date()
        },
        $setOnInsert: {
          nickname: "WeChat User",
          avatarUrl: ""
        }
      },
      {
        upsert: true,
        new: true
      }
    );

    const token = jwt.sign(
      {
        userId: String(user._id),
        openId: user.openId
      },
      this.configService.get<string>("JWT_SECRET") || "development-secret",
      {
        expiresIn: "7d"
      }
    );

    return {
      token,
      user: {
        id: String(user._id),
        nickname: user.nickname,
        avatarUrl: user.avatarUrl
      }
    };
  }
}
