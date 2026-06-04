import { Body, Controller, Post } from "@nestjs/common";

import { WechatLoginDto } from "./dto/wechat-login.dto";
import { AuthService } from "./auth.service";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("wechat")
  loginWithWechat(@Body() body: WechatLoginDto) {
    return this.authService.loginWithWechat(body.code);
  }
}
