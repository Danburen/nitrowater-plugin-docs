# 平台支持与适配说明

VeloChatX 目前支持 **Velocity** 和 **BungeeCord** 两个代理端。两个平台共用同一套领域逻辑、配置结构与功能，少量差异来自平台 API 限制。

## 支持状态

| 平台 | 状态 | 说明 |
|---|---|---|
| [Velocity](https://docs.papermc.io/velocity/) | 完整支持 | 推荐 3.3.0 及以上 |
| [BungeeCord](https://www.spigotmc.org/wiki/bungeecord/) | 支持 | 以支持 MC 26.3 的 26.1-R0.1-SNAPSHOT API 编译；部分效果受平台 API 限制 |
| Bukkit / Spigot / Paper | 未提供入口 | WaterAPI 已包含 Bukkit 适配层，但 VeloChatX 暂未提供 Bukkit 主类 |

> [!NOTE]
> 发布包内同时包含 Velocity 与 BungeeCord 的描述文件，同一个 jar 可直接放入对应代理端的 `plugins/` 目录。  
> 两个平台共用相同的配置文件结构（`config.yml`、`broadcast.yml`、`message.yml`），但玩家与远程凭据数据分别保存在各自代理的 `plugins/VeloChatX/data.db.mv.db` 中。

## 平台差异

| 功能 | Velocity | BungeeCord |
|---|---|---|
| 跨服聊天、频道隔离、私聊、提及 | 支持 | 支持 |
| 提及标题提示 | 支持 | 支持 |
| 提及音效 | 支持 | 不支持（BungeeCord API 无音效接口，自动忽略） |
| 屏蔽、封禁、聊天开关、违禁词过滤、`/vcx me` | 支持 | 支持 |
| 定时广播、玩家进出广播 | 支持 | 支持 |
| Tab 列表 | 支持 header/footer 与玩家条目前缀 | 仅支持 header/footer；玩家条目增删改自动忽略 |
| `chat-format-model` | `none` / `legacy` / `mini-message` | `none` / `legacy`（不解析 MiniMessage） |
| LuckPerms 前缀/后缀/组信息 | 支持（未安装时自动降级） | 支持（未安装时自动降级） |
| 命令与 Tab 补全 | Velocity 原生命令树 | 命令树扁平化分发，支持按权限过滤的 Tab 补全 |
| bStats 统计 | 支持 | 不支持 |
| 配置维护、占位符、远程平台 | 支持 | 支持 |

## 服务器 ID 与配置

`server.list` 下的服务器 ID 必须与代理端实际注册的名称一致（区分大小写）：

- Velocity：对应 `velocity.toml` 的 `[servers]` 段；
- BungeeCord：对应代理端 `config.yml` 的 `servers` 段。

启动自检与 `/vcx status` 会把 `server.list` 的声明与代理端实际注册的服务器进行对比，规则与诊断输出在两端一致，详见[跨服聊天与频道配置](/guide/config/cross-server-chat)。

## 适配方式

- 插件核心逻辑与平台无关，平台能力通过 WaterAPI 的 SPI 适配：
  - 消息/广播发送、标题、音效、权限、调度器、Tab 列表、命令注册、控制台输出与日志后端；
  - 平台入口只负责组装对应适配器并启动 `Kernel`。
- Velocity 入口基于 `WaterPlugin`，BungeeCord 入口基于 `BungeePlugin`；两者共享同一个 `VeloChatXBootstrap` 初始化流程。
- Bukkit 适配器已位于 WaterAPI 中，后续可直接复用同一套 Kernel 与服务初始化逻辑。

## 相关文档

- [快速开始](/guide/intro/get-start)
- [跨服聊天与频道配置](/guide/config/cross-server-chat)
- [权限和指令](/reference/cmdsAndPerms)
