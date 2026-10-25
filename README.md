# Codex 重置信息追踪与提醒窗口

持续发现、核验 Codex 重置相关公开信息，把原帖、本人回复、预告时间、完成证据及待核验内容组织为事件，在 Codex 原生风格窗口中显示和提醒。不是额度余额监控，也不是另一个模型选择器。

> 如果本项目对你或你的 AI 开发有帮助，下载使用或借鉴后，欢迎点个 [Star](https://github.com/EagleRanger/codex-reset-monitor) 支持。

**Codex reset monitor · reset tracker · Tibo / thsottiaux · reset announcement · reminder window · timing · event graph · Windows · agent skill**

## 两个项目，按功能分清

- 本项目：重置信息发现、原帖核验、上下文图关联、分类、时间、状态与提醒窗口。Skill：`codex-reset-monitor`。
- [多模态桥接与额度窗口](https://github.com/EagleRanger/codex-multimodel-quota-bridge)：OpenAI/DeepSeek/GLM接入、切换、对话衔接和三源额度。不是把额度和重置合在一个新项目中。

**目前是项目、Skill、说明和发布入口拆分，底层仍共用组件，尚未功能完全隔离。** 本包带完整同版源码依赖，不需安装另一项目的Skill；同机复用同一缓存和一套启动链。原生窗口仍经统一桌面代理、模型目录和界面注入装配，运行时可能同时显示额度/模型界面。不能宣传本版“完全不触碰模型配置的reset-only安装器”。见[共用边界](docs/shared-runtime.md)。

## 本次更新：截至10月25日已验收稿

- **先关联，再判断**：构建已核验原帖的引用/回复图，不因中间回复未分类就断开上下文。明确ID、同作者、时序、72小时事件根和有界路径限制仍保留。
- **无法判断不当作没有**：相关但暂时未分类的原帖进入持久待核验状态；读取失败或下次主页未出现不丢弃。后续证据可解除，不强行编造结论。
- **预告、完成、发卡分开**：补齐短日更标题、无动词时间回复和传播完成语义；否定、未来传播、无关对象、卡片发放不能当个人额度已重置。
- **时间窗口清楚**：支持noon/midnight、before上限及PST/PDT歧义；完成时间随状态显示，12小时后转历史，刷新不续期、不重新打开旧预测。
- **个人反馈不冒充官方**：按准确事件根匹配接收方自己的到账反馈，区分实际观测时间与“何时收到反馈”；不跨事件继承，不拿反馈记录时间污染预测样本。
- **刷新与证据分开**：自动约120秒、手动绕过缓存、并发合并；失败保留旧记录和上次成功时间。覆盖有限时不能说全网没有新消息。
- **可选通知发件箱接口**：事件/阶段/实质时间变化去重，未知发送结果不重发；不带作者手机、联系人、适配器或配置。没有接收方自行配置就不发送，不是开箱即用的微信通知工具。

冻结源码为`0.1.0+codex.20261025160000`，Hook131、服务15；来源锁、143文件指纹随包。共享代码444/444离线回归通过，包括旧公开包的PowerShell中文编码修复；不替代接收方实机验证、未来信源可达性或个人到账。

## 接收方怎么用

1. 下载[完整ZIP](https://github.com/EagleRanger/codex-reset-monitor/releases/latest)，保留`dependencies/`。自备Windows10/11、Codex Desktop、Node.js22+；公开重置信息读取不要求提供X登录凭据或模型API Key。
2. 双击`准备运行组件.cmd`，只做离线缓存准备/校验，不启动软件、读取实际Key或写配置。已用桥接项目时复用同一路径。
3. 安装或让Codex读取`skills/codex-reset-monitor/SKILL.md`。仅复制Skill而省略运行组件不会出现窗口。
4. 保存工作并完全退出旧Codex，再用`启动-Codex-重置提醒窗口.cmd`装配共用代理、目录、服务及窗口。本次发布不代你启动，也不改作者当前运行环境。
5. 在真实窗口核对原帖链接、预告/完成、北京时间、过期、待核验、手动和一次自然刷新，确认无重复入口或遮挡头像。`刷新-重置信息数据源.cmd`仅请求共用后台服务，不证明窗口已挂载。

不需要手机提醒时不要创建任何通知配置。已有本机通知配置且`enabled:true`时，运行组件会沿用；需按自己已授权范围核对，不要把配置、发件箱、设备和联系人上传。通知适配器需自行配置，见[通知接口边界](docs/notification-adapter.md)。

## 来源、历史与许可

从[原组合项目](https://github.com/EagleRanger/codex-multimodel-quota-bridge)独立为v1.0.0，原链接与Release保留；旧组合下载不能划成这个新仓库的下载量。共用组件版本为v2.3.0，不是本项目版本号。

重置分类曾参考并改编[xlsophiebrighter-beep/codex-reset-scout](https://github.com/xlsophiebrighter-beep/codex-reset-scout)，保留完整MIT许可；本项目持续迭代了上下文图、待核验持久化、时间和窗口显示，不把自己的旧bug泛化成对上游所有版本的评价。Mochall为共用菜单注入基础，其他同类研究边界见[第三方说明](THIRD_PARTY_NOTICES.md)。

EagleRanger提出需求及验收，OpenAI Codex协助实现、整理与校验。MIT；非OpenAI官方产品，不保证未来所有公告形式、X公开页面或Codex版本持续兼容。
