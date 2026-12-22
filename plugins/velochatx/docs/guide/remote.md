# NitroWater 远程平台 <Badge type="warning" text="实验性" />

NitroWater 远程平台连接是 VeloChatX 的**实验性**可选功能，默认关闭。它把插件实例接入 NitroWater 平台，目前只提供实例入口、心跳注册、命令通道和最小只读状态查询；后续计划在其上扩展 AI 配置生成等能力（尚未实现）。

启用该功能即表示你同意[隐私协议](/privacy)。

## 当前能力

- 心跳注册：向 NitroWater 注册实例身份；
- SSE 命令长连接：接收平台下发的白名单命令；
- 只读 `status` 查询：返回 `state`、在线玩家数量、插件版本与代理端版本；
- 本地结果 outbox：命令结果暂时未上传成功时保存在本地，恢复后补传。

不包含：统计面板、聊天历史查看、AI 配置生成（均在[未来计划](/roadmap)中说明或暂未实现）。

## 配置

在 `config.yml` 中设置：

```yaml
remote:
  # 是否启用 NitroWater 远程平台连接；默认关闭
  enable: false
  # 站点根地址；留空使用内置默认地址 https://nitrowater.site
  # /api/public/instance 由插件自动拼接，不要填写完整接口路径
  endpoint: ""
```

- `remote.enable`：默认 `false`；关闭或未配置 API key 时不会发起任何出站请求。
- `remote.endpoint`：只填写站点根地址（例如 `https://nitrowater.site` 或自建地址）；留空时使用内置默认地址。
- 修改 `remote.enable` 或 `remote.endpoint` 后，执行 `/velochatx config reload config` 即可：关闭 `remote.enable` 会立即停止出站连接，修改 `remote.endpoint` 会在当前连接运行时重连；也可以使用 `/velochatx reload`。
- API key 不要写在 `config.yml` 中：请使用下面的命令或环境变量。

## 设置 API key

在游戏内或控制台执行（需要 `velochatx.admin.remote` 权限）：

```text
/velochatx remote set <密钥>
```

- 密钥格式为 `nw_` 加 43 位 base64url 字符；设置后本地加密保存，实例 UUID 保持不变；
- 命令与日志不会回显完整密钥，只会显示脱敏形式；
- 也可以设置环境变量 `VCX_REMOTE_API_KEY`，其优先级高于本地保存的密钥，且不会写入磁盘。

其他远程命令：

```text
/velochatx remote status       # 查看连接状态、脱敏密钥、实例 ID 与待发结果
/velochatx remote connect      # 手动连接（要求已启用且已配置密钥）
/velochatx remote disconnect   # 断开并停止所有出站请求
```

完整的指令与权限见[权限和指令](/reference/cmdsAndPerms)。

## 数据与隐私

- **会发送**：心跳中的协议版本、实例 UUID、启动 ID、序号、启动时间、插件版本、代理端版本；SSE 连接中的实例 ID 与事件 ID；收到 `status` 请求时回传的在线人数与版本信息；所有请求的 `Authorization` 请求头。
- **不会上传**：聊天内容、玩家名字或 UUID、聊天历史、频道/广播/服务器绑定配置、完整 `config.yml`、本地数据库与服务器日志。
- **本地保存**：API key 加密保存在 `data.db` 的 `remote_credential` 表，待发结果保存在 `remote_event_queue` 表；加密密钥位于插件目录的 `remote.key`。

完整说明请阅读[隐私协议](/privacy)。

## 开源

源码公开在 [GitHub](https://github.com/Danburen/VeloChatX)，可自行审计上述行为。
