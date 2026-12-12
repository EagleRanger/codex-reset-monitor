# Codex 重置信息追踪与提醒窗口

追踪并核验 Codex 重置公开消息、事件关系及北京时间，在原生风格窗口显示；可选使用 Codex 登录额度进行 AI 语义判断。

**v1.1.1 · 2026-12-12 · Windows · Codex Desktop · quota window · reset monitor · agent skill**

本项目如对你或你的 AI 开发有帮助，欢迎自愿点个 [Star](https://github.com/EagleRanger/codex-reset-monitor) 支持。

## 只读接入检查

在完整项目根目录使用 PowerShell 7 运行 `pwsh -NoProfile -File scripts/status-json.ps1`。该命令只读核对本机缓存和锁定的 173 个文件，不启动客户端或服务，不读取账户配置，不连接网络。退出码 0 表示缓存文件通过，2 表示缺失或不一致。服务、窗口与数据默认均为 unknown。

指定 `-CacheRoot` 可核对本地固定磁盘上的独立缓存父目录，拒绝链接。`-Observation` 可传入调用方提供的本地 JSON 文件，最多 2048 字节。仅允许 runtime、observedAt、service、window、data 五个字段。runtime 须与 runtime.lock.json 中的 runtime_id 一致，observedAt 为五分钟内带时区的 ISO 8601 时间，其余三项为布尔值。输出 source 为 provided-observation 时仅表示调用方的观察记录。该记录不能证明服务器余额或授予任何操作权限。

可用 Node.js 22+ 执行 `node examples/map-notice.test.mjs` 验证离线提醒字段映射。事件 key 作为稳定 ID。映射不会发送消息、访问设备或判断账户是否已重置。

共享运行包沿用 v2.4.0，现有启动和联网功能未变。本次仅验证离线检查路径。升级前保留原完整目录，新版解压到单独目录。回滚时恢复原入口，无需替换共享缓存。

## v1.1.0 历史更新

- 重置信号支持可选 Codex 登录额度驱动的 AI 上下文判断，独立选模、默认关闭，保留缓存、日限额及中断不重放。
- 补齐官方长帖与事件关系核验、北京时间换算，分清预告、完成公告、个人到账及重置券。
- 更新提醒窗口的互斥、关闭、自动恢复与设置入口；通知仍需接收方自行配置，不携带作者目标或发送记录。

同版共享组件包含 0.1.6 本机账单同步扩展；两个项目复用同一运行组件，不启动两套服务。接收方仍需配置自己的账户、分析模型和通知入口；本发布不会热替换任何已运行窗口，也不触发模型调用或通知。


## 下载与接入

1. 从[最新 Release](https://github.com/EagleRanger/codex-reset-monitor/releases/latest)下载完整 ZIP，保留 dependencies。接收方自备 Windows、Codex Desktop、Node.js 22+。
2. 先运行“准备运行组件.cmd”，只解包并核验完整依赖；两个项目复用同一份缓存，不要启动两套服务。让接收 AI 读取 skills 下相应 SKILL.md 与 [功能/测试清单](docs/features.md)。
3. 保存工作后由接收方自行决定退出 Codex，再用本包启动入口装配。准备成功不等于窗口已挂载；核对四项数值/未知、详情开关、Escape、个人资料可达和重载后的唯一入口。
4. API 美元余额支持[可选 Chrome 本机自动同步](docs/api-balance-snapshot.md)，由使用者登录并核对自己的组织后显式启用；未连接或失败保留旧值和原时间。不提供 API 模型执行能力，不导入作者账号记录。
5. 重置 AI 默认关闭，在重置详情“分析设置”中独立选模型和开关；使用已登录 Codex 的额度，失败不转付费 API。历史样本与边界见 [验证记录](docs/reset-history-validation-20261028.md)。

## 项目与共享边界

本次仍是两个项目：[多模态桥接＋额度窗口](https://github.com/EagleRanger/codex-multimodel-quota-bridge) 与 [重置信息追踪提醒](https://github.com/EagleRanger/codex-reset-monitor)。底层仍共享运行链，可能同时显示已装配的另一项界面，不宣称完全功能隔离。非额度桥接维持 v2.3.0，只抽取最新源中的额度/重置改动；新 API 模型执行、聊天排序和 CAD 实验没有随包。

## 来源与验证

额度显示曾参考 [keaipiao/codex-quota](https://github.com/keaipiao/codex-quota)；菜单/注入基础及重置分类借鉴见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)，完整许可随依赖保留。EagleRanger 提出需求与验收，OpenAI Codex 协助开发、整理和校验。
