# 隐私协议 <Badge type="warning" text="实验性" />

> 适用功能：VeloChatX 的 NitroWater 远程平台连接（`config.yml` 中的 `remote` 配置）。
> 更新日期：2026-12-23。

本协议说明 VeloChatX 的**实验性** NitroWater 远程平台连接功能会处理哪些信息、不会处理哪些信息，以及你可以如何控制这些信息。

## 适用范围与启用方式

- 该功能默认关闭（`remote.enable: false`），**关闭或未配置 API key 时不会发起任何出站请求**。
- 只有当你将 `remote.enable` 设为 `true`，并通过 `/velochatx remote set <密钥>` 或环境变量 `VCX_REMOTE_API_KEY` 配置了 NitroWater 签发的 API key 后，插件才会连接远程平台。
- **启用此功能即表示你已阅读并同意本协议。** 如不同意，请保持 `remote.enable: false` 且不要配置 API key。

## 功能用途

该功能用于把 VeloChatX 实例接入 NitroWater 平台：

- 进行实例注册与心跳；
- 维持命令通道，用于接收平台下发的白名单请求；
- 在平台请求时返回最小只读状态（在线人数与版本信息）。

当前版本**不提供**统计面板、聊天历史查看或 AI 配置生成；AI 配置生成等后续能力仅为规划，见[未来计划](/roadmap)。

## 会发送到远程平台的信息

以下信息会发送到你配置的 `remote.endpoint`（留空时为内置默认地址 `https://nitrowater.site`）：

| 场景 | 发送的信息 |
|---|---|
| 心跳（约每 30 秒一次） | 协议版本、插件本机生成的实例 UUID（`instanceId`）、每次启动随机生成的 `bootId`、递增序号 `seq`、启动时间 `startTime`、插件版本 `pluginVersion`、代理端版本 `proxyVersion` |
| 命令长连接（SSE） | `instanceId` 查询参数；断线重连时附带上次收到的事件 ID（`Last-Event-ID`）；连接本身携带 `Authorization` 请求头 |
| 状态查询（仅收到 `status` 命令时） | 命令结果：`state`（当前固定为 `RUNNING`）、在线玩家数量 `onlinePlayers`、插件版本 `pluginVersion`、代理端版本 `proxyVersion` |
| 所有请求的认证头 | `Authorization: Bearer <API key>` |

另外，与任何 HTTPS 请求一样，NitroWater 服务器可能记录 IP 地址、请求时间、请求路径等常规访问日志，用于安全、防滥用和故障排查。

## 不会上传的信息

当前版本**不会上传**：

- 聊天内容（公共聊天、私聊、提及）；
- 玩家名字或玩家 UUID；
- 聊天历史；
- 频道、广播、服务器绑定配置；
- 完整的 `config.yml`；
- 本地数据库 `data.db`；
- 服务器日志；
- 服务器地址、端口或服务器列表。

## 本地保存的信息

远程功能会在插件数据目录中保存少量本地数据：

- `data.db` 的 `remote_credential` 表：密钥标识、密钥末 4 位、密钥哈希、AES-GCM 加密后的 API key、实例 UUID（平台报告实例冲突时插件会轮换该 UUID）、平台下发的显示名、权限范围、连接状态与时间戳。
- `data.db` 的 `remote_event_queue` 表：尚未上传成功的命令结果（例如 `status` 查询结果），最多保留 200 条。
- 内存中的运行状态：最后收到的事件 ID、心跳序号、停止原因与连接状态，用于诊断和断线续传；重启后重新生成启动 ID 并从平台重新同步。
- `remote.key`：插件自动生成的本地密钥文件，用于加解密上述 API key；请勿公开或分享该文件及整个插件数据目录。
- 如果 API key 通过环境变量 `VCX_REMOTE_API_KEY` 提供，它只存在于进程环境中，不会写入磁盘。
- 日志与 `/velochatx remote status` 只显示脱敏后的密钥（例如 `nw_****<末 4 位>`），不会回显完整密钥。

## 共享与第三方

- 上述数据只会发送至管理员配置的 `remote.endpoint`；默认地址为 NitroWater 官方平台 `https://nitrowater.site`。
- 我们不会向其他第三方出售或共享这些数据。
- 如果管理员将 `remote.endpoint` 指向自建或其他第三方服务，数据将由该 endpoint 的运营者按照其自身政策处理。

## 你的选择与控制

- **停止上传**：将 `remote.enable` 设为 `false` 并执行 `/velochatx config reload config`（或 `/velochatx reload`）即可立即停止出站连接；也可以执行 `/velochatx remote disconnect` 临时停止或重启代理服。
- **移除平台侧凭据**：在 NitroWater 平台吊销 API key 或移除已登记的实例。
- **移除本地数据**：建议先停止代理服；当前版本没有单独清除远程密钥的命令，可删除 `data.db` 中的 `remote_*` 表记录，或删除整个 `data.db` 与 `remote.key`。注意删除整个 `data.db` 会同时丢失玩家屏蔽列表、跨服聊天开关与封禁记录等全部本地玩家数据，操作前请先备份。
- **数据删除协助**：如需删除 NitroWater 平台上已登记的实例信息，可在 NitroWater 平台移除实例/吊销凭据，或通过 [GitHub 仓库](https://github.com/Danburen/VeloChatX) 联系作者。

## 协议变更与未来计划

本功能仍处于实验阶段，接口、传输方式与字段可能随版本调整。若未来新增数据收集或上传（例如 AI 配置生成、聊天历史查看），我们会在功能上线前更新本协议与配置模板中的说明。继续启用该功能即视为接受更新后的协议。

当前未实现的后续规划见[未来计划](/roadmap)；源码公开在 [GitHub](https://github.com/Danburen/VeloChatX)，可自行审计上述行为。
