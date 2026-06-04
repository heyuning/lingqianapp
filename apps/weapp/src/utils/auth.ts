import { request } from "./request";

type LoginResponse = {
  token: string;
  user: {
    id: string;
    nickname: string;
    avatarUrl: string;
  };
};

export async function loginWithWechat() {
  const loginResult = await new Promise<UniApp.LoginRes>((resolve, reject) => {
    uni.login({
      provider: "weixin",
      success: resolve,
      fail: reject
    });
  });

  if (!loginResult.code) {
    throw new Error("No login code returned from wechat.");
  }

  const response = await request<LoginResponse>({
    url: "/api/auth/wechat",
    method: "POST",
    data: {
      code: loginResult.code
    }
  });

  uni.setStorageSync("token", response.token);
  uni.setStorageSync("user", response.user);

  return response;
}
