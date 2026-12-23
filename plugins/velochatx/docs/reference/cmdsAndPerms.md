# 权限和指令

本页介绍 VeloChatX 的指令、别名与权限节点。

主指令支持以下别名，效果完全一致：

```text
/velochatx
/vcx
/vc
/chatx
```

> [!TIP]
> `/vcx help` 无需任何权限，任何玩家（包括控制台）都可以使用，并且只会列出**你有权限执行**的子指令。
> 指令补全同样会按权限过滤，没有权限时不会枚举在线玩家名字。
> 两个代理端均支持上述指令别名与权限过滤；BungeeCord 使用扁平化命令树分发，行为与 Velocity 一致。

## 玩家指令

以下指令面向玩家；除 `/vcmsg` 也可从控制台执行外，其余都需要玩家身份并在**游戏内**执行。

| 指令 | 别名 | 说明 | 权限节点 |
|---|---|---|---|
| `/mention <玩家>` | `/men`、`/at` | 提及某个玩家：对方会收到提示消息，可选屏幕标题与提示音 | `velochatx.player.mention` |
| `/vcmsg <玩家> <消息...>` | `/vctell` | 向某个玩家发送跨服私聊 | `velochatx.player.vcmsg` |
| `/vcx on` | - | 开启自己的跨服聊天接收/转发 | `velochatx.player.on` |
| `/vcx off` | - | 关闭自己的跨服聊天接收/转发 | `velochatx.player.off` |
| `/vcx block <玩家>` | - | 屏蔽某个玩家 | `velochatx.player.block` |
| `/vcx unblock <玩家>` | - | 取消屏蔽某个玩家 | `velochatx.player.unblock` |
| `/vcx list [block]` | - | 查看自己已屏蔽的玩家列表 | `velochatx.player.list` |
| `/vcx me` | - | 查看自己的跨服聊天开关、封禁与屏蔽状态 | `velochatx.player.me` |

### 提及 `/mention <玩家>` {#mention-command}

- 发送者会看到「你提及了谁」，被提及者会看到「谁提及了你」；
- 若开启 `mention-show-title`，被提及者屏幕中央还会显示标题；
- 会播放一次提示音（BungeeCord 端受平台 API 限制不会播放）；
- 被提及者如果屏蔽了你，你会看到“已发送”，但对方不会收到（静默屏蔽）。

### 私聊 `/vcmsg <玩家> <消息...>` {#message-command}

- 消息只会在发送者与接收者之间显示；
- 支持从控制台执行：控制台作为发送者，名称使用 `server.proxy` 的显示名；
- 消息文本会作为一整段处理，可以包含空格；
- 同样受屏蔽列表影响：
  - 对方屏蔽了你：你看到“已发送”，对方收不到；
  - 你屏蔽了对方：消息会被静默丢弃。

### 跨服聊天开关 `/vcx on|off`

- 关闭后，你不再接收其他服务器的聊天消息，你的消息也不会转发到其他服务器；
- 状态保存在插件数据库中，重连后保持；
- 不影响你使用私聊、提及与定时广播。

### 屏蔽 `/vcx block|unblock <玩家>` 与列表 `/vcx list`

`/vcx block <玩家>` 后：

- 你不再收到该玩家的跨服聊天、提及与私聊；
- 该玩家不会收到“被屏蔽”的提示（静默屏蔽）；
- 你主动向对方发私聊时，消息会被静默丢弃；
- 屏蔽关系保存在数据库，代理服重启后仍然有效。

`/vcx list` 等价于 `/vcx list block`，列出你已屏蔽的玩家；没有记录时会提示列表为空。

### 个人状态 `/vcx me`

依次显示三行：跨服聊天开关（已开启 / 已关闭）、跨服聊天封禁状态（正常 / 剩余时长 / 永久）和已屏蔽玩家列表（无 / 玩家名列表），无需管理员权限。

## 管理员指令

### 玩家与控制台都能执行

| 指令 | 说明 | 权限节点 |
|---|---|---|
| `/vcx status` | 显示服务器绑定、频道、广播统计与绑定问题 | `velochatx.admin.status` |
| `/vcx show-channel-info` | 列出所有频道及其在线人数 | `velochatx.admin.show-channel-info` |
| `/vcx reload` | 重载全部配置，并重排定时任务、重新检查绑定 | `velochatx.admin.reload` |
| `/vcx config reload [config\|message\|broadcast\|all]` | 只重载指定配置文件 | `velochatx.admin.config` |
| `/vcx config diff [config\|message\|broadcast\|all]` | 只读查看与内置模板的差异 | `velochatx.admin.config` |
| `/vcx config update [config\|message\|broadcast\|all]` | 补齐缺失键（保留自定义值/注释，写前备份；会先执行待应用迁移） | `velochatx.admin.config` |
| `/vcx config migration [config\|message\|broadcast\|all] [--dry-run]` | 把旧结构迁移到当前结构 | `velochatx.admin.config` |
| `/vcx remote <set <密钥>\|status\|connect\|disconnect>` | 管理 NitroWater 远程平台连接（实验性；密钥不会回显） | `velochatx.admin.remote` |
| `/vcx ban <玩家> [时长]` | 禁止某位玩家在跨服聊天发言（省略时长则永久；单位 s/m/h/d/w/mo/y，可组合） | `velochatx.admin.ban` |
| `/vcx ban list` | 列出当前被禁止跨服聊天发言的玩家 | `velochatx.admin.ban` |
| `/vcx unban <玩家>` | 解除某位玩家的跨服聊天封禁 | `velochatx.admin.unban` |

配置相关命令的细节见[配置维护与升级](/guide/config/maintenance)。

### 跨服聊天封禁 `/vcx ban` {#ban-commands}

- `/vcx ban <玩家> [时长]`：省略时长表示永久封禁；纯数字按秒解析；支持 `s` / `m` / `h` / `d` / `w` / `mo` / `y` 单位与组合（例如 `100`、`30m`、`1d12h`）。
- 重复封禁会叠加时长：新的时长会加到当前剩余时间上（例如先 `10m` 再 `5m`，剩余约 `15m`）；永久封禁不会被限时封禁降级。不支持负数时长，需要完全解除封禁时使用 `/vcx unban`。
- 封禁只限制玩家在**公共跨服聊天中发言**；被禁止的玩家仍可接收跨服聊天，也可以使用私聊与提及。封禁成功时如果目标在线会立即收到一次 `message.yml` 中 `banned-message` / `banned-permanent-message` 的提示；离线玩家会在下次登录时收到一次提示，之后被封禁期间尝试发言会被静默拦截，不再每次重复提示。
- `/vcx ban list` 显示当前有效封禁与剩余时间（`-` 表示永久）；过期封禁会自动失效并清理。
- `/vcx unban <玩家>` 解除封禁；如果目标在线，会收到一次 `unbanned-message` 的解封提示。
- 封禁记录保存在 `data.db` 的 `player_ban` 表中，重启后仍然有效。

### NitroWater 远程平台（实验性） `/vcx remote` {#remote-commands}

- `/vcx remote set <密钥>`：设置 NitroWater 签发的 API key（格式 `nw_` 加 43 位 base64url 字符），本地加密保存；若当前尚未连接，会立即尝试连接。设置密钥本身不会改变实例 UUID（仅当平台检测到同一实例被复制并返回 409 冲突时才会轮换），完整密钥不会在命令回显、日志或补全中出现。
- `/vcx remote status`：显示启用状态、连接状态、脱敏密钥、实例 UUID、显示名、待发送结果数量、最后事件 ID 与停止原因。
- `/vcx remote connect`：手动连接或重试；要求 `remote.enable: true` 且已配置密钥。
- `/vcx remote disconnect`：断开连接并停止所有出站请求。

> [!NOTE]
> 远程连接因密钥失效（401）、权限不足（403）、实例数量超限、平台关闭集成（503）或连续冲突而停止时，`remote status` 会显示 `halt` 原因；认证与权限类错误不会自动清空或轮换本地密钥。

启用即表示同意[隐私协议](/privacy)，配置与数据说明见[远程平台](/guide/remote)。

### 仅游戏内执行

| 指令 | 说明 | 权限节点 |
|---|---|---|
| `/vcx placeholder <文本>` | 解析整段文本中的占位符并显示结果 | `velochatx.admin.placeholder` |

`placeholder` 会把**整行剩余内容**作为模板，不局限于一个参数，例如：

```text
/vcx placeholder 你好 {player}，你在 {server}，当前频道 {channel}
```

> [!NOTE]
> `placeholder` 需要玩家上下文才能解析玩家类占位符，因此只能游戏内使用。
> `/vcx status` 输出中的“已注册/未注册”指的是「配置声明」与「代理端已注册」的对比，不是服务器进程的存活状态。

## 权限模型

插件权限树以 `velochatx` 为根，分为两个组：

```text
velochatx
├─ player        # 玩家组
│  ├─ mention
│  ├─ vcmsg
│  ├─ on / off
│  ├─ block / unblock
│  ├─ list
│  └─ me
└─ admin         # 管理组
   ├─ status
   ├─ show-channel-info
   ├─ placeholder
   ├─ reload
   ├─ config
   ├─ remote
   ├─ ban
   └─ unban
```

每个子指令采用**任一满足**（any-of）的判定方式：

| 指令类型 | 满足任意一个节点即可执行 |
|---|---|
| 玩家指令 | `velochatx.player.<指令>`、`velochatx.player`、`velochatx.admin` |
| 管理指令 | `velochatx.admin.<指令>`、`velochatx.admin` |
| `help` | 无需权限 |

这意味着：

- 只给 `velochatx.player` 就能使用全部玩家指令；
- 需要精细授权时，可以只给 `velochatx.player.mention` 之类的单指令节点；
- `velochatx.admin` 会同时获得全部管理指令与玩家指令。

> [!IMPORTANT]
> Velocity 与 BungeeCord 都没有原版 OP 概念，权限必须通过对应代理端的权限插件授予（推荐 LuckPerms）。

LuckPerms 授权示例（Velocity 使用 `/lpv`；BungeeCord 使用该平台 LuckPerms 对应指令，通常为 `/lp` 或 `/lpb`）：

```text
# 给默认组玩家权限
/lpv group default permission set velochatx.player true

# 给管理组全部管理权限
/lpv group admin permission set velochatx.admin true

# 只允许某个玩家查看状态
/lpv user Steve permission set velochatx.admin.status true
```

## 常见问题

**执行指令提示“未知的命令”？**
确认使用的是 `/velochatx`、`/vcx`、`/vc` 或 `/chatx`，而不是只输入 `/velochatx` 后跟了不存在的子指令。

**提示“您无权使用该命令”？**
说明子指令存在但当前来源没有对应权限；先检查 LuckPerms 的 `velochatx.player` / `velochatx.admin`。

**控制台执行玩家指令提示“此命令只能在游戏中使用”？**
`on/off/block/unblock/list/me/placeholder/mention` 需要玩家身份；`vcmsg`、`status`、`show-channel-info`、`config`、`reload`、`remote`、`ban`、`unban` 可以在控制台执行。
