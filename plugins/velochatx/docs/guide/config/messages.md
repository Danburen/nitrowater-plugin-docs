# 消息与本地化

本页说明玩家可见消息文件 `message.yml` 的结构、可自定义内容与注意事项。

## 文件与版本

- 插件首次启动时，会根据 `config.yml` 的 `locale`（`zh` / `en`）从内置模板生成 `message.yml`；
- `message.yml` 的 `config-version` 当前为 `2.1.0`，由配置维护命令使用，通常不需要手动修改；
- **所有键都不能删除或改名**，否则对应消息或命令提示会缺失；值可以自由修改；
- 管理员/控制台文本（命令帮助、`/vcx status`、绑定诊断、封禁管理提示、远程平台状态等）位于内置的 `system-message/*.yml`，打包在 jar 内，不会生成到插件目录。

> [!NOTE]
> `locale` 决定首次生成的消息模板语言以及内置系统消息语言，属于启动期配置；修改后建议重启代理服。`player-locale` 目前为预留项，保持 `global` 即可。

## 文本格式

`message.yml` 中的值支持：

- **颜色代码**：使用 `§`（例如 `§6`、`§c`、`§r`）以及常见的传统格式代码；请保持 YAML 引号完整；
- **占位符**：支持 `{Player}`、`{Prefix}`、`{Suffix}`、`{Group}`、`{Server}`、`{Message}`、`{proxy}` 等，大小写不敏感，也兼容 `%player%` 写法，完整列表见[占位符参考](/reference/placeholder)；
- **Java 格式化参数**：部分消息包含 `%s`（例如 `fail-find-player-message`、`banned-message`），用于由插件填入玩家名或剩余时长。删除或改写 `%s` 会丢失对应动态内容，但不会导致插件崩溃。

> [!TIP]
> 只有玩家上下文或命令上下文能解析的占位符才会被替换；无法解析的占位符会保持原样或解析为空。可以用 `/vcx placeholder <文本>` 在游戏内预览整段文本的解析结果。

## 消息键分类

| 分类 | 主要键 | 说明 |
|---|---|---|
| 提及 | `mention-to-message`、`mention-receive-message`、`mention-title-show-main`、`mention-title-show-sub` | 发送者/接收者提示与屏幕标题文本 |
| 私聊 | `msg-to-message`、`msg-receive-message` | 发送者与接收者各看到一条；`{Message}` 为私聊内容 |
| 屏蔽 | `has-block-message`、`has-unblock-message`、`reject-list-show-message`、`empty-list-show-message` | `/vcx block`、`/vcx unblock`、`/vcx list` 的反馈 |
| 聊天开关 | `enable-vc-chat-message`、`disable-vc-chat-message` | `/vcx on` / `/vcx off` 的反馈 |
| 违禁词与封禁 | `ban-words-message`、`banned-message`、`banned-permanent-message`、`unbanned-message` | 违禁词拦截、封禁/解封通知；`banned-message` 含剩余时间 `%s` |
| 通用与错误 | `no-self-action-message`、`fail-find-player-message`、`unknown-command-message`、`only-in-game-message`、`no-permission-message`、`incorrect-command-arguments-message`、`cant-load-message` | 命令通用提示；`fail-find-player-message` 的 `%s` 为目标玩家名 |

> [!WARNING]
> 封禁、解封和违禁词触发时的服务器端提示、命令帮助与错误详情属于 `system-message/*.yml`，不是 `message.yml` 的键；自定义玩家可见文案时请先确认键所在文件。

## 修改与生效

1. 编辑 `plugins/VeloChatX/message.yml`；
2. 执行 `/vcx config reload message` 只重载消息文件（同时刷新内置系统消息），或执行 `/vcx reload` 执行完整重载；
3. 如需核对当前文件与模板的差异，执行 `/vcx config diff message`；
4. 插件升级后执行 `/vcx config update message` 可补齐新增键与缺失注释，并保留你已修改的值和注释。

示例：把提及接收消息改成更简洁的样式：

```yaml
mention-receive-message: "§e{Player} §7提到了你"
```

示例：自定义封禁提示（保留 `%s` 显示剩余时间）：

```yaml
banned-message: "§c你已被禁止在跨服聊天发言，剩余时间：%s"
```

更多配置维护命令见[配置维护与升级](/guide/config/maintenance)。
