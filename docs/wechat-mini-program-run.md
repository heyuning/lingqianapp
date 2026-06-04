# 微信小程序运行指南

这份文档对应当前项目：

- 小程序前端：`uni-app`
- 后端服务：`NestJS`
- 数据库：`MongoDB`

项目路径：

- 前端：`C:\Users\Thinkpad\Desktop\lingqianapp\apps\weapp`
- 后端：`C:\Users\Thinkpad\Desktop\lingqianapp\apps\server`
- 环境变量：`C:\Users\Thinkpad\Desktop\lingqianapp\.env`

## 1. 先确认本机环境

运行这个项目前，建议先确认以下软件已经安装：

1. `Node.js`
2. `npm`
3. `MongoDB`
4. `HBuilderX`
5. `微信开发者工具`

推荐版本：

- `Node.js 18+`
- `MongoDB 6+`

## 2. 项目结构说明

当前项目核心目录如下：

```text
lingqianapp/
  .env
  apps/
    server/   NestJS 后端
    weapp/    uni-app 微信小程序
  docs/
    wechat-mini-program-run.md
```

## 3. 配置后端环境变量

项目已经有一个根目录环境文件：

`C:\Users\Thinkpad\Desktop\lingqianapp\.env`

当前内容如下：

```env
MONGODB_URI=mongodb://127.0.0.1:27017/family-ledger
WECHAT_APP_ID=your_wechat_app_id
WECHAT_APP_SECRET=your_wechat_app_secret
JWT_SECRET=replace-with-a-strong-secret
PORT=3000
```

你需要重点修改这两个值：

- `WECHAT_APP_ID`
- `WECHAT_APP_SECRET`

它们要替换成你自己微信小程序后台的真实配置。

如果只是先本地看页面，不立刻测真实微信登录，可以先不改；但点击登录时接口会失败，这是正常的。

## 4. 启动 MongoDB

后端依赖 MongoDB。

如果你本机已经安装并注册成服务，一般只要确认 MongoDB 已经启动即可。

常见检查方式：

```powershell
mongosh
```

如果能进入 Mongo Shell，说明数据库大概率是通的。

如果没有启动，先启动 MongoDB，再继续后面的步骤。

## 5. 安装并启动 NestJS 后端

进入后端目录：

```powershell
cd C:\Users\Thinkpad\Desktop\lingqianapp\apps\server
```

安装依赖：

```powershell
npm install
```

启动开发服务：

```powershell
npm run start:dev
```

正常情况下，后端会运行在：

```text
http://localhost:3000
```

### 5.1 如何判断后端启动成功

你可以看终端是否出现类似 Nest 启动成功的信息。

也可以直接访问接口：

- `http://localhost:3000/api/stats/summary?userId=123`

这个地址即使会因为 `userId` 非法报错，也至少能证明服务已经起来了。

### 5.2 后端常见报错

#### 报错 1：`Configuration key "MONGODB_URI" does not exist`

原因：

- 没有 `.env`
- `.env` 不在正确位置
- 启动目录不对

当前项目已经支持从以下位置读取：

1. `apps/server/.env`
2. 项目根目录 `.env`

推荐使用根目录这个文件：

`C:\Users\Thinkpad\Desktop\lingqianapp\.env`

#### 报错 2：MongoDB 连接失败

原因通常是 MongoDB 没启动。

检查 `.env` 中这行是否正确：

```env
MONGODB_URI=mongodb://127.0.0.1:27017/family-ledger
```

#### 报错 3：微信登录失败

原因通常是：

- `WECHAT_APP_ID` 不对
- `WECHAT_APP_SECRET` 不对
- 小程序 `AppID` 和服务端配置不一致

## 6. 安装 uni-app 小程序依赖

进入前端目录：

```powershell
cd C:\Users\Thinkpad\Desktop\lingqianapp\apps\weapp
```

安装依赖：

```powershell
npm install
```

## 7. 配置 uni-app 的请求地址

当前小程序请求地址在：

[apps/weapp/src/config/index.ts](C:\Users\Thinkpad\Desktop\lingqianapp\apps\weapp\src\config\index.ts)

当前内容：

```ts
export const baseURL = "http://localhost:3000";
```

如果你是本机联调，先保持这样即可。

注意：

- 在微信开发者工具里，`localhost` 是否可访问取决于你的运行方式
- 真机调试时，手机不能访问你电脑的 `localhost`

所以开发阶段通常有两种情况：

### 情况 A：只在开发者工具里调试

可以先尝试保留：

```ts
export const baseURL = "http://localhost:3000";
```

如果访问失败，再改成你电脑局域网 IP，例如：

```ts
export const baseURL = "http://192.168.1.10:3000";
```

### 情况 B：真机调试

必须把 `localhost` 改成你电脑的局域网 IP。

例如：

```ts
export const baseURL = "http://192.168.1.10:3000";
```

同时确保：

1. 手机和电脑在同一局域网
2. 防火墙没有拦截 `3000` 端口
3. 微信小程序后台已配置合法 request 域名

## 8. 配置微信小程序 AppID

当前小程序配置文件：

[apps/weapp/src/manifest.json](C:\Users\Thinkpad\Desktop\lingqianapp\apps\weapp\src\manifest.json)

你需要关注：

```json
"mp-weixin": {
  "appid": "wx508e35a1238931f1"
}
```

这里的小程序 `AppID` 必须和后端 `.env` 里的 `WECHAT_APP_ID` 保持一致。

如果你要换成自己的小程序，就要同时修改两处：

1. `apps/weapp/src/manifest.json`
2. `C:\Users\Thinkpad\Desktop\lingqianapp\.env`

## 9. 用 HBuilderX 运行 uni-app 到微信开发者工具

这是当前项目最推荐的运行方式。

### 9.1 用 HBuilderX 打开项目

打开：

`C:\Users\Thinkpad\Desktop\lingqianapp\apps\weapp`

不要打开根目录，直接打开 `apps/weapp` 更清晰。

### 9.2 在 HBuilderX 中运行到微信开发者工具

在 HBuilderX 中选择：

1. `运行`
2. `运行到小程序模拟器`
3. `微信开发者工具`

首次运行时，HBuilderX 可能会要求你配置微信开发者工具安装路径。

### 9.3 在微信开发者工具中查看

HBuilderX 编译完成后，会自动拉起微信开发者工具，或者生成编译结果供你导入。

如果需要手动导入，通常导入的是 HBuilderX 输出的小程序构建目录，不是源码目录本身。

## 10. 微信开发者工具里需要注意的设置

进入微信开发者工具后，建议检查以下内容：

1. `AppID` 是否正确
2. 是否勾选了“不校验合法域名、web-view、TLS 版本以及 HTTPS 证书”

开发阶段如果你的后端还是本地服务，通常需要临时关闭合法域名校验，否则本地接口可能不能请求。

这个选项一般在开发者工具的“详情”或“本地设置”里。

## 11. 首次联调建议顺序

建议你按下面顺序启动，成功率最高：

1. 启动 MongoDB
2. 启动后端 `NestJS`
3. 确认 `http://localhost:3000` 服务可访问
4. 打开 `apps/weapp`
5. 确认 `baseURL` 指向正确地址
6. 在 HBuilderX 运行到微信开发者工具
7. 打开首页
8. 最后再测试微信登录

## 12. 当前项目里微信登录的实际流程

当前项目首页登录逻辑在：

[apps/weapp/src/utils/auth.ts](C:\Users\Thinkpad\Desktop\lingqianapp\apps\weapp\src\utils\auth.ts)

流程如下：

1. 小程序调用 `uni.login({ provider: 'weixin' })`
2. 微信返回 `code`
3. 小程序把 `code` 提交给后端：
   `POST /api/auth/wechat`
4. 后端调用微信 `jscode2session`
5. 后端返回：
   - `token`
   - `user`

如果这一步失败，通常优先检查：

1. `manifest.json` 里的 `appid`
2. 根目录 `.env` 里的 `WECHAT_APP_ID`
3. 根目录 `.env` 里的 `WECHAT_APP_SECRET`

## 13. 如果只想先看页面，不关心微信登录

如果你现在只是先看首页 UI，不想马上处理微信登录，可以这样理解：

- 页面本身可以先跑起来
- 统计接口如果没有用户 ID，可能不会返回真实数据
- 登录按钮点击后会失败，但不影响你先看界面

也就是说，前端页面联调和真实微信授权不是必须一次全部打通。

## 14. 推荐排查顺序

如果小程序没有成功跑起来，优先按这个顺序查：

1. `npm install` 是否成功
2. MongoDB 是否启动
3. 后端 `npm run start:dev` 是否成功
4. `.env` 是否存在
5. `manifest.json` 中 `appid` 是否填写正确
6. `baseURL` 是否可访问
7. 微信开发者工具是否关闭了本地调试时的域名校验

## 15. 当前项目关键文件

- 后端环境变量：[.env](C:\Users\Thinkpad\Desktop\lingqianapp\.env)
- 后端入口：[apps/server/src/main.ts](C:\Users\Thinkpad\Desktop\lingqianapp\apps\server\src\main.ts)
- 后端模块：[apps/server/src/app.module.ts](C:\Users\Thinkpad\Desktop\lingqianapp\apps\server\src\app.module.ts)
- 小程序请求配置：[apps/weapp/src/config/index.ts](C:\Users\Thinkpad\Desktop\lingqianapp\apps\weapp\src\config\index.ts)
- 小程序配置：[apps/weapp/src/manifest.json](C:\Users\Thinkpad\Desktop\lingqianapp\apps\weapp\src\manifest.json)
- 首页页面：[apps/weapp/src/pages/index/index.vue](C:\Users\Thinkpad\Desktop\lingqianapp\apps\weapp\src\pages\index\index.vue)

## 16. 下一步建议

建议你先完成这三步：

1. 把 `.env` 里的微信配置换成真实值
2. 确认 `manifest.json` 里的 `appid` 正确
3. 先在微信开发者工具里把首页跑起来

等你跑通以后，下一步最值得继续做的是：

- 新增记账页
- 账单列表页
- 家庭成员页
- JWT 鉴权守卫
