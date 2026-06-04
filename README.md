# Family Ledger Mini Program

家庭记账微信小程序基础骨架，采用以下技术栈：

- `uni-app`：微信小程序前端
- `NestJS`：后端 API 服务
- `MongoDB + Mongoose`：数据存储

## Project Structure

```text
apps/
  server/   NestJS API
  weapp/    uni-app mini program
```

## Features

- 微信登录：小程序端调用 `uni.login`，服务端通过微信 `jscode2session` 换取 `openid`
- 首页统计：展示本月支出、收入、结余、分类占比
- MongoDB 数据模型：用户、账单记录
- 示例统计接口：返回首页展示数据

## Environment

复制 `.env.example` 并按实际值填写：

- `MONGODB_URI`
- `WECHAT_APP_ID`
- `WECHAT_APP_SECRET`
- `JWT_SECRET`
- `PORT`

## Run

### 1. Server

```bash
cd apps/server
npm install
npm run start:dev
```

默认地址：`http://localhost:3000`

### 2. Weapp

```bash
cd apps/weapp
npm install
```

然后：

1. 用 HBuilderX 打开 `apps/weapp`
2. 运行到微信开发者工具
3. 在微信开发者工具里填入合法小程序 `AppID`

开发时请把 `apps/weapp/src/config/index.ts` 中的 `baseURL` 改成你的服务端地址。

如果服务端不是本机，需要把域名加入微信小程序后台的合法 request 域名。

## API Routes

- `POST /api/auth/wechat`
- `GET /api/stats/summary?userId=...`

## WeChat Login Flow

1. 小程序首页点击登录
2. 调用 `uni.login({ provider: 'weixin' })`
3. 将 `code` 发送给 `POST /api/auth/wechat`
4. 服务端请求微信 `jscode2session`
5. 根据 `openid` 创建或更新用户
6. 返回业务 token 和用户信息

## Next Steps

- 接入账单新增、编辑、删除
- 增加家庭成员与共享账本
- 增加月度图表和预算提醒
- 接入真实 JWT 鉴权守卫
- 为首页统计接口补充种子数据和分页账单列表
