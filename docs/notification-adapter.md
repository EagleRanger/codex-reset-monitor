# 可选通知接口，不是附带的手机工具

公开包包含`reset-wechat-notifier.mjs`及其离线测试，因为新版共用服务静态依赖这个模块；不包含作者的cc-connect手机适配器、Python环境、设备、联系人、配置、发件箱或真实回执。

没有本机配置时模块不发送。已有`%LOCALAPPDATA%/CodexModelPicker/reset-wechat-config.json`且`enabled:true`时会继续使用，不能声称启动新版服务绝不会发送。仅在接收方明确要求通知、拥有目标设备/账号且允许准确收件人的范围内单独配置；不要从作者环境复制配置。

配置验证要求version1、enabled布尔值、activatedAt、Python与adapter绝对路径、接收人recipient、设备serial；可选bootstrapEventId必须是准确事件根。具体字段以共享源码`validateConfig`为准。路径由接收方自己提供，不硬编码作者路径；不要把上述真实值提交仓库。

适配器是Python程序，从stdin接受JSON（id/message/recipient/serial），stdout只能输出协议JSON：`sender_ui_verified`、`deferred`或`unknown_do_not_resend`。这不是任意Webhook URL接口。手机UI发送必须由接收方独立实现授权、身份、唯一联系人、草稿保护、共享锁和回执验收；本包不替其实现或验证。

发件箱按事件根、阶段和实质时间变化去重，完成替换未发旧预告；首次不刷整个历史。未知尝试不重发，明确未动作的延后等待空闲，过期不补发。后台通知与窗口刷新异步，不以“已入队”冒充手机实际收到。

只需桌面提醒窗口时完全不必启用手机接口。接收方新增的其他通知通道应自行开发和验收，不能把离线协议测试当作真实发送成功。
