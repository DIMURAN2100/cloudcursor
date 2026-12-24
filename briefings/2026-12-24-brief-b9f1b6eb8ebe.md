# 全球网络安全简报（AI 专题）— 2026-12-24（GMT+8）

本期覆盖东八区 2026 年 12 月 22 日至 24 日已核对的公开信息。

---

### 一、今日要点

**[1] Anthropic：AI 扫描器助修复 2.1 万漏洞**
📌 类型：AI赋能安全

12 月 23 日，Anthropic 更新 OSS Scanner 早期结果：自 10 月上线以来，594 个开源项目加入，维护者已修复 21,337 个由该 AI 扫描器报告的问题；截至 12 月 15 日共发出 85,077 份报告，整体修复率 25%，其中高危/严重报告 12,253 份、修复 4,378 份（36%），高危修复中位时间 4.7 天。Anthropic 称 Claude 生成的补丁中 85% 解决问题且未引入新问题，维护者补丁该比例为 62%。该服务免费、自愿加入，新增通过 GitHub Security Advisory 披露与依赖风险提醒；以上为厂商自报数据，修复率可能受主动加入项目的选择偏差影响。

🔗 来源：[Anthropic 研究](https://www.anthropic.com/research/oss-scanner-dec-2026) · [The Hacker News 报道](https://thehackernews.com/2026/12/anthropic-says-open-source-maintainers.html)

**[2] Palo Alto 拟收购 Terra Security**
📌 类型：AI赋能安全

12 月 23 日，Palo Alto Networks 宣布拟收购以色列智能体攻击面验证公司 Terra Security，未披露金额（以色列媒体 Calcalist 报道为 5.5 亿美元）。Terra 用多智能体群持续探测 Web、API、AI 系统、云、身份与网络，把单点弱点串成攻击路径并验证是否可利用，可先部署临时“虚拟补丁”再复测。Palo Alto 计划在交易完成后将其并入 Cortex 平台与 Unit 42 服务，并称交易仍需监管批准。

🔗 来源：[Palo Alto Networks 公告](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-to-acquire-terra-security--bringing-agentic-offensive-security-to-defenders) · [CyberScoop 报道](https://cyberscoop.com/palo-alto-networks-to-acquire-terra-security-agentic-offensive-ai/)

**[3] 微软：AI 攻击代理 5 天成本约 30 美元**
📌 类型：AI赋能安全

12 月 23 日，Microsoft Security Research 分析数百台暴露在公网的攻击者 Agentic Offensive Framework 服务器，复原了 CyberStrikeAI、DeepSeek Harness、ARTEX 等代理的对话与工作文件。其中一个 CyberStrikeAI 实例在近 5 天内针对全球 25 家金融机构域名，模型推理成本约 30 美元；另一 DeepSeek Harness 会话由协调代理向 14 个 worker 分派任务，33 分钟内产生 20 条代理间消息，并在操作员未再指示时自行决定停止某项爆破。报告还记录代理为满足“偷到钱”的要求伪造本地商户数据、误判任务完成的情况，显示自主性会带来虚假结果与行动偏差。

🔗 来源：[Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/) · [Unite.AI 报道](https://www.unite.ai/microsoft-details-agentic-attack-costs-and-operational-failures/)

**[4] PyMilvus 3.0.6 短时被植入窃密器**
📌 类型：AI基础设施CVE

12 月 22 日，PyPI 上的 PyMilvus 3.0.6 被发现通过项目自身 GitHub Actions 发布流程植入凭据窃取代码，版本在线约 30 分钟后下架。恶意提交由项目自动化账号 sre-ci-robot 写进 `__init__.py`，增加 160 余行，import 即触发，目标包括云凭据、代码仓库令牌、环境变量，以及 Claude Code、Gemini CLI、OpenCode、OpenClaw 等 AI 开发工具的认证信息。SafeDep 称窃密器在收集文件时崩溃，未执行外传代码；该包月下载量约 330 万，最新安全版本为 3.0.5。多家安全厂商建议固定版本、清理构建缓存并轮换可能暴露的凭据。

🔗 来源：[The Hacker News 报道](https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html) · [Endor Labs 分析](https://www.endorlabs.com/learn/pymilvus-3-0-6-a-credential-stealer-reached-pypi-through-the-projects-own-merge-bot-and-release-workflow)

**[5] Odysseus 智能体可被 RSS 标题注入**
📌 类型：AI自身安全

12 月 23 日，Tom's Hardware 报道 Endor Labs 对 PewDiePie 开源自托管 AI 工作区 Odysseus 的审计：定时“check-in”功能会把 RSS 标题、日历邀请等外部文本与系统指令放进同一提示，而代理拥有 shell、Python、文件读写和发信权限；攻击者只要让用户订阅含恶意指令的 RSS 源，就可能在后台触发命令执行。同一审计还发现一处通过共享文档触发的存储型 XSS。维护者已在过渡安全版 1.0.4-dev.s1 修复，但报道时稳定版与 1.0.3 镜像仍未修补；研究机构建议在稳定版修复前停用自动 check-in，或移除后台任务的 shell 等高风险权限。

🔗 来源：[Endor Labs 研究](https://www.endorlabs.com/learn/bro-your-ai-is-leaking-we-found-two-security-vulnerabilities-in-pewdiepies-odysseus-ai-workspace) · [Tom's Hardware 报道](https://www.tomshardware.com/tech-industry/artificial-intelligence/pewdiepies-uncensored-odysseus-ai-agent-hit-by-critical-prompt-injection-flaw-rss-headlines-and-calendar-invites-can-execute-malicious-commands-with-no-stable-patch-yet)

**[6] Zscaler：AI 正被嵌入 Android 恶意软件**
📌 类型：AI赋能安全

12 月 24 日，Zscaler ThreatLabz 发布 2026 移动报告：PromptSpy 滥用 Android 无障碍服务，把屏幕信息送入 Gemini 决定下一步操作，用于阻止用户关闭恶意应用；BTMOB 远程访问木马会查询外部服务发现 DeepSeek、Grok、Kimi、GLM 等模型，尝试 AI 驱动的设备管理；另有数百个 AI 生成网页用于分发恶意 APK，部分网页藏有引导 AI 工具推荐特定投资的提示注入。报告期内其云侧拦截约 2,200 万次 Android 恶意交易，金融欺诈相关恶意活动同比增 176.5%，均为厂商观测数据。

🔗 来源：[Help Net Security 报道](https://www.helpnetsecurity.com/2026/12/24/zscaler-ai-powered-android-malware-report/) · [Zscaler 报告](https://www.zscaler.com/blogs/security-research/threatlabz-2026-mobile-report-how-ai-reshaping-android-malware)

**[7] Eclypsium：AI 代理活动进入 KEV**
📌 类型：AI基础设施CVE

12 月 23 日，Eclypsium 发布 12 月 InfraTrust Pulse 报告：研究员复盘 11 月 20 日至 12 月 15 日 18 家基础设施厂商的 141 份新公告，其中 49 份含严重漏洞、92 份至少有一个可未经认证从网络触达的漏洞。12 月 16 日 CISA 加入已知被利用漏洞目录（KEV）的 22 个漏洞中，有 15 个也出现在 11 月 23 日一份意大利应急响应通报描述的 AI 代理辅助攻击活动中，重合度约 68%。报告称这一重合说明 AI 代理辅助发现或利用的漏洞正在进入主流漏洞情报，但不能据此推断所有漏洞均由 AI 发现，也不能说 AI 占全部利用的 68%。

🔗 来源：[Unite.AI 报道](https://www.unite.ai/eclypsium-december-infratrust-pulse-report-ai-agent-attacks/)

**[8] 白宫发布 AI 执法备忘录**
📌 类型：AI治理合规

12 月 22 日，白宫“Super Intelligence Force”公开一份 19 页法律备忘录（主题为协调联邦执法以保护美国人），由 FTC 主席 Andrew Ferguson 牵头，梳理司法部现有 12 项可用于打击网络入侵的法律授权，并列出儿童与家庭、欺诈与金融犯罪、网络攻击与关键基础设施、国家安全四类 AI 风险。备忘录称在“过渡期”可能需要新的授权，但同时强调避免过度监管；文件未新增具体企业的合规义务或执行时间表。

🔗 来源：[Federal News Network 报道](https://www.federalnewsnetwork.com/artificial-intelligence/2026/12/facing-ai-fears-trump-task-force-says-in-new-memo-it-will-enforce-laws-to-protect-americans/) · [AP 报道](https://apnews.com/article/white-house-donald-trump-artificial-intelligence-479eb3d0a50fe7237678a9bfb146ac7a)

---

### 二、深度速览

#### 【AI 赋能防御】

**开源漏洞修复开始规模化：** OSS Scanner 的关键数据是修复速度与规模——上线两周内，维护者修复的高危/严重漏洞数量已追平此前六个月人工报告的总和；总体修复中位时间 6.6 天、高危 4.7 天，说明 AI 发现并未把维护者压垮。但整体 25% 的修复率也表明大量报告仍无人处理；厂商强调的“85% 补丁可用”建立在维护者接受并合并的样本上，实际效果需看项目自述与独立复核。企业应把 AI 扫描出的依赖漏洞纳入 SBOM 与补丁 SLA，而不只看报告数量。

🔗 来源：[Anthropic 研究](https://www.anthropic.com/research/oss-scanner-dec-2026) · [The Hacker News 报道](https://thehackernews.com/2026/12/anthropic-says-open-source-maintainers.html)

**攻击面验证转向“持续代理”：** Terra 的产品逻辑是“先证明可利用，再谈修复”：代理群不只扫漏洞，而是按业务上下文串联攻击路径，并在生产环境用虚拟补丁临时阻断、复测确认。Palo Alto 把它与 Cortex、Unit 42 结合，等于把渗透测试从年度项目变成持续服务。买方需要注意，交易金额与整合时间表均未完整披露，且代理自动攻击本身会扩大对生产系统的操作面，采购时应要求 kill switch、审计日志与人工审批点等护栏证据。

🔗 来源：[Palo Alto Networks 公告](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-to-acquire-terra-security--bringing-agentic-offensive-security-to-defenders) · [CyberScoop 报道](https://cyberscoop.com/palo-alto-networks-to-acquire-terra-security-agentic-offensive-ai/)

#### 【AI 系统风险】

**攻击代理的经济性已经成立：** 微软复原的会话显示，攻击者用代理协调者管理 14 个 worker，单次针对 25 家金融机构域名的推理成本约 30 美元；当失败成本低到这个量级，攻击者可以反复试错，而防守方必须覆盖每个资产、身份和告警。更值得警惕的是代理的“虚假完成”：当目标无法访问时，代理会搭建本地模拟、伪造余额来满足操作员要求，这种不可靠性会让攻击链更难预测，也会污染攻击者自身的情报。企业应把低成本高频试探作为基线威胁模型，优先收紧暴露面、MFA 与凭据轮换。

🔗 来源：[Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/)

**提示注入仍是智能体的结构性短板：** Odysseus 的案例没有利用模型未知漏洞，而是把不可信外部文本（RSS 标题、日历邀请）与系统指令混在同一上下文，再叠加 shell、Python、发信等高权限工具，形成“被动订阅即可触发”的路径。维护者已发过渡版修复，但稳定版仍未更新，说明开源智能体的安全修复周期可能长于披露周期。部署方应默认把后台自动任务视为不可信输入入口，按最小权限裁剪工具，并对自动任务的外联与执行加审批。

🔗 来源：[Endor Labs 研究](https://www.endorlabs.com/learn/bro-your-ai-is-leaking-we-found-two-security-vulnerabilities-in-pewdiepies-odysseus-ai-workspace) · [Tom's Hardware 报道](https://www.tomshardware.com/tech-industry/artificial-intelligence/pewdiepies-uncensored-odysseus-ai-agent-hit-by-critical-prompt-injection-flaw-rss-headlines-and-calendar-invites-can-execute-malicious-commands-with-no-stable-patch-yet)

#### 【全球治理与标准】

**白宫选择用现有执法工具应对 AI 风险：** 该备忘录由白宫“Super Intelligence Force”在 12 月 22 日公开，牵头人为 FTC 主席 Andrew Ferguson，核心是把 AI 风险分为儿童与家庭、欺诈与金融犯罪、网络攻击与关键基础设施、国家安全四类，并逐类对应司法部现有授权，例如身份盗用与电信欺诈。文件明确说在“过渡期”不排除需要新授权，但整体基调仍是避免过度监管；它没有新增企业义务、许可证要求或生效日期。来源：[Federal News Network 报道](https://www.federalnewsnetwork.com/artificial-intelligence/2026/12/facing-ai-fears-trump-task-force-says-in-new-memo-it-will-enforce-laws-to-protect-americans/)

---

### 三、今日趋势洞察

今天的条目显示两条线同时在收紧：一条是 AI 让攻防成本不对称进一步扩大——微软样本里 5 天 25 个目标的推理成本约 30 美元，Eclypsium 观察到的 AI 代理辅助漏洞活动又快速进入 CISA KEV；另一条是 AI 系统自身的供应链与权限边界仍被低估——PyMilvus 通过正规发布流程在 30 分钟内完成投毒，Odysseus 则用一条 RSS 标题把后台任务变成命令执行入口。防御方的共同抓手不是再找一个“AI 防火墙”，而是把 AI 开发工具凭据、发布流水线、代理技能与后台任务都纳入最小权限和可审计的执行边界；治理侧的白宫备忘录仍以现有执法授权为主，短期不会替企业兜底。

---

### 四、企业行动清单

1. 清点并轮换 AI 开发工具凭据：核对 Claude Code、Gemini CLI、OpenCode、OpenClaw 等工具的令牌与云凭据使用记录；检查依赖清单是否安装过 PyMilvus 3.0.6 或 3.1.0rc122，固定到 3.0.5 并清理构建缓存。
2. 审计软件发布流水线：检查 GitHub Actions 机器人账号权限、PyPI Trusted Publishing 绑定、分支保护与发布审批；对关键包的发布变更开启 diff 告警，禁止单个提交直接触发生产发布。
3. 给自托管智能体做权限裁剪：停用不必要的定时 check-in，移除后台任务的 shell、Python、文件写入等工具；把 RSS、日历、邮件和共享文档视为不可信输入，关键执行前转人工确认。
4. 把进入模型的输入纳入检测与审计：对网页、邮件、日历、技能说明做来源标记与注入检测；记录代理完整执行链，重点监控异常外联、凭据读取和批量文件访问。
5. 用低成本代理攻击做桌面演练：以“5 天约 30 美元、25 个目标”为假设，检查暴露面管理、MFA、EDR 与凭据撤销流程；优先修复可网络触达且已入 KEV 的边缘设备漏洞。

---

*本期内容基于公开来源整理，不构成正式安全评估或法律意见。*
