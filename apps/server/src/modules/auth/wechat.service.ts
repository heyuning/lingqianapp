import { BadGatewayException, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

type WechatSessionResponse = {
  openid?: string;
  session_key?: string;
  unionid?: string;
  errcode?: number;
  errmsg?: string;
};

@Injectable()
export class WechatService {
  constructor(private readonly configService: ConfigService) {}

  async getSession(code: string) {
    const appId = this.configService.get<string>("WECHAT_APP_ID");
    const appSecret = this.configService.get<string>("WECHAT_APP_SECRET");

    if (!appId || !appSecret) {
      throw new BadGatewayException("Missing WeChat app credentials.");
    }

    const params = new URLSearchParams({
      appid: appId,
      secret: appSecret,
      js_code: code,
      grant_type: "authorization_code"
    });

    const response = await fetch(
      `https://api.weixin.qq.com/sns/jscode2session?${params.toString()}`,
      {
        method: "GET"
      }
    );

    const data = (await response.json()) as WechatSessionResponse;

    if (!response.ok || data.errcode || !data.openid) {
      throw new BadGatewayException(
        data.errmsg || "Failed to exchange WeChat login code."
      );
    }

    return data;
  }
}
