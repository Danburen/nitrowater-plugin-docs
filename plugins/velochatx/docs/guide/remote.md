# NitroWater 远程平台 <Badge type="warning" text="实验性" />

NitroWater 远程平台连接是 VeloChatX 的**实验性**可选功能，默认关闭。它把插件实例接入 NitroWater 平台，目前提供实例入口、心跳注册、SSE 命令通道与最小只读 `status` 状态查询；后续计划在其上扩展 AI 配置生成等能力（尚未实现）。

启用该功能即表示你同意[隐私协议](/privacy)。

## 当前能力

- 心跳注册：约每 30 秒向 NitroWater 上报实例身份、序号与版本信息；
- SSE 命令长连接：接收平台下发的显式能力请求，断线支持退避重连与 `Last-Event-ID` 续传；
- 只读 `status` 查询：返回 `state`（`RUNNING`）、在线玩家数量、插件版本与代理端版本；
- 本地结果 outbox：命令结果暂未上传成功时保存在本地，恢复后补传，最多保留 200 条；
- 连接诊断：记录连接状态、最后事件 ID 与停止原因，可通过 `/velochatx remote status` 查看。

当前暴露的远程能力只有只读 `status`，不会执行任意命令。不包含统计面板、聊天历史查看或 AI 配置生成（见[未来计划](/roadmap)与[隐私协议](/privacy)）。

## 配置

在 `config.yml` 中设置：

```yaml
remote:
  # 是否启用 NitroWater 远程平台连接；默认关闭
  enable: false
  # 站点根地址；留空使用内置默认地址 https://nitrowater.site
  # 插件会自动拼接 /api/public/instance
  endpoint: ""
```

- `remote.enable`：默认 `false`；关闭或未配置 API key 时不会发起任何出站请求。
- `remote.endpoint`：填写站点根地址（例如 `https://nitrowater.site` 或自建地址）；留空使用内置默认地址。`/api/public/instance` 由插件自动拼接，旧配置中已包含完整路径时也会兼容识别。
- 修改 `remote.enable` 或 `remote.endpoint` 后，执行 `/velochatx config reload config` 即可：关闭 `remote.enable` 会立即停止出站连接，修改 `remote.endpoint` 会在当前连接运行时重连；也可以使用 `/velochatx reload`。
- API key 不要写在 `config.yml` 中：请使用下面的命令或环境变量。
- TLS 证书校验默认开启；仅在排查问题且 `debug: true` 时，可通过系统属性 `velochatx.remote.tls.verify=false` 或环境变量 `VCX_REMOTE_TLS_VERIFY=false` 临时关闭，不应用于生产环境。

## 设置 API key

在游戏内或控制台执行（需要 `velochatx.admin.remote` 权限）：

```text
/velochatx remote set <密钥>
```

- 密钥格式为 `nw_` 加 43 位 base64url 字符；设置后本地加密保存，设置密钥本身不会改变实例 UUID；
- 命令与日志不会回显完整密钥，只会显示脱敏形式；
- 也可以设置环境变量 `VCX_REMOTE_API_KEY`，其优先级高于本地保存的密钥，且不会写入磁盘。

其他远程命令：

```text
/velochatx remote status       # 启用状态、连接状态、脱敏密钥、实例 UUID、显示名、待发结果、最后事件与停止原因
/velochatx remote connect      # 手动连接或重试（要求已启用且已配置密钥）
/velochatx remote disconnect   # 断开并停止所有出站请求
```

完整的指令与权限见[权限和指令](/reference/cmdsAndPerms)。

## 连接状态与异常处理

`/velochatx remote status` 中的连接状态来自本地凭据状态：

| 状态 | 含义 |
|---|---|
| `IDLE` | 尚未建立过连接或尚无有效状态 |
| `CONNECTED` | 心跳已成功，平台已确认实例 |
| `RECONNECTING` | 网络异常或服务暂不可用，正在后台重试 |
| `DISCONNECTED` | 已手动断开、配置关闭或平台关闭集成 |
| `REVOKED` | 平台拒绝了 API key（401），需要重新签发 |

常见停止/恢复行为：

- 网络异常、5xx、429 等可恢复错误会自动退避重试；恢复后可执行 `/vcx remote connect` 立即重试；
- API key 被拒绝（401）、缺少作用域（403）、同一 API key 的实例数量超过限制或平台关闭集成（503）会停止连接并记录 `halt` 原因，需要修复平台侧配置后手动重连；
- 如果平台检测到同一实例被复制（409 冲突），插件会在短暂重试后轮换实例 UUID 并重新注册；连续多次冲突仍无法解决时会停止并保留当前 UUID；
- 收到未知 `not_found` 响应时会提前触发下一次心跳，而不是等到完整的心跳周期。

## 数据与隐私

- **会发送**：心跳中的协议版本、实例 UUID、启动 ID、序号、启动时间、插件版本、代理端版本；SSE 连接中的实例 ID 与事件 ID；收到 `status` 请求时回传的在线人数与版本信息；所有请求的 `Authorization` 请求头。
- **不会上传**：聊天内容、玩家名字或 UUID、聊天历史、频道/广播/服务器绑定配置、完整 `config.yml`、本地数据库与服务器日志。
- **本地保存**：API key 加密保存在 `data.db` 的 `remote_credential` 表，待发结果保存在 `remote_event_queue` 表；加密密钥位于插件目录的 `remote.key`。

完整说明请阅读[隐私协议](/privacy)。

## 开源

源码公开在 [GitHub](https://github.com/Danburen/VeloChatX)，可自行审计上述行为。
