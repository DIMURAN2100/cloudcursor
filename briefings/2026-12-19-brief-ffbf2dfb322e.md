# 全球网络安全简报（AI 专题）— 2026-12-19（GMT+8）

本期覆盖东八区 2026 年 12 月 17 日至 12 月 19 日已核对的公开信息。

---

### 一、今日要点

**[1] Prism Coder 记忆网关未认证暴露**
📌 类型：AI基础设施CVE

12 月 18 日，Prism Coder 披露 CVE-2026-97392（CVSS 9.4）。该产品为 AI 编码智能体提供持久会话记忆，19.2.5 之前版本的 HTTP bridge 将请求转发至内部 MCP 网关时不做认证；任何能访问该 bridge 的远程调用方均可读取持久项目上下文，并修改未来 AI 会话所依赖的存储项目记忆。修复版本为 19.2.5。

🔗 来源：[GitHub 安全公告](https://github.com/dcostenco/prism-coder/security/advisories/GHSA-g3wf-5xg2-c4vh) · [CVE-2026-97392](https://www.cve.org/CVERecord?id=CVE-2026-97392)

**[2] Agentica 沙箱逃逸 9.3 分**
📌 类型：AI自身安全

12 月 17 日，Agentica（shibing624/agentica）披露 CVE-2026-154724（CVSS 4.0 9.3 / CVSS 3.1 8.8）：1.6.6 之前版本可通过提示注入把含 core.fsmonitor 配置的嵌套 Git 仓库添加为 gitlink，触发宿主 git status 执行 fsmonitor 命令，从而在沙箱外运行宿主命令并读取隐藏文件与凭据。修复版本为 1.6.6。

🔗 来源：[GitHub Issue](https://github.com/shibing624/agentica/issues/47) · [CVE-2026-154724](https://www.cve.org/CVERecord?id=CVE-2026-154724)

**[3] Google Cloud Vertex AI 训练作业提权**
📌 类型：AI基础设施CVE

12 月 18 日，NVD 发布 CVE-2026-137925（CVSS 9.4）：Google Cloud Vertex AI 自定义训练作业中存在权限过高问题，获准创建自定义作业的已认证攻击者可利用配置不当的 Google 提供训练容器镜像获取项目 Vertex AI Service Agent 凭据，并以提升后的服务代理权限行动。Google 称漏洞已于 2026 年 11 月 9 日修复，客户无需采取操作。

🔗 来源：[Google Cloud 安全公告](https://docs.cloud.google.com/support/bulletins#gcp-2026-099) · [CVE-2026-137925](https://www.cve.org/CVERecord?id=CVE-2026-137925)

**[4] Gemini Titanium 48 小时发现百个 0-day**
📌 类型：AI赋能安全

12 月 16 日（UTC），Google 发布面向网络防御的前沿模型 Gemini Titanium，并通过 Fairwind Beacon 层级向经审核的关键基础设施运营方、盟友政府机构及授权安全研究方开放。Google 称五名研究人员与团队在 48 小时提前测试窗口内借助该模型发现并上报逾 100 个关键系统 0-day，均按负责任披露处理；Chrome 团队用 CodeMender 评估时，Titanium 检出的已验证漏洞数为同级竞品模型 5 倍，含 Chromium 中 140 个此前未知漏洞，超 97% 测试用例的补丁质量更优；Google SecOps 基准上真实告警准确率 85.2%、根因分析 79.9%、速度为此前最高分模型 2.3 倍。Google 未披露受影响产品与漏洞编号。

🔗 来源：[Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) · [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/google-gemini-titanium-ai-model/) · [FreeBuf](https://www.freebuf.com/news/518841.html)

**[5] Anthropic 发现的 Drupal 漏洞遭在野利用**
📌 类型：AI赋能安全

12 月 17 日，Drupal 发布 SA-CORE-2026-020（CVE-2026-154269），称核心 JSON:API 模块对受限数据的访问检查不足，未认证攻击者可读取本不应公开的数据；公告写明该漏洞正在被在野利用，且由 Anthropic OSS Scanner 发现（编号 ANT-2026-A0G3R7C7 等）。修复版本为 10.6.24、11.4.15、11.5.1 和 12.0.1；未安装 JSON:API 模块的站点不受影响，Drupal Steward 仅阻断部分已知攻击向量。

🔗 来源：[Drupal 安全公告](https://www.drupal.org/sa-core-2026-020) · [SecurityWeek](https://www.securityweek.com/second-anthropic-found-drupal-flaw-comes-under-attack/)

**[6] ARTEX 类框架占关键事件三分之一**
📌 类型：AI赋能安全

12 月 17 日，ReliaQuest 发布 2026 年 9–11 月威胁报告称，以其调查的“关键”事件计，ARTEX 等智能体攻击框架（AOF）占三分之一。此类框架让操作者用自然语言给出目标后自动规划攻击、协调 AI 工作节点并在失败时改道，降低入侵所需技能；常见入口包括未认证文件上传、代码注入、SQL 注入、未打补丁漏洞与暴露的自动化主机，进入后执行 whoami、systeminfo、nltest 等发现命令并搜索密钥。ReliaQuest 指出 ARTEX 留下独特命名痕迹可供狩猎，并称补丁关闭入口后仍需吊销或轮换被窃凭据。

🔗 来源：[ReliaQuest 威胁报告](https://reliaquest.com/threat-research/threat-report/whats-trending-top-cyber-attacker-techniques-september-november-2026/) · [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/artexlike-frameworks-third/)

**[7] Mercor 安全事件致客户暂停项目**
📌 类型：AI基础设施CVE

12 月 17 日，AI 数据标注公司 Mercor 首席执行官 Brendan Foody 公开承认一起安全事件影响其基础设施的“有限部分”，部分客户暂停了少量项目以配合安全审查；事件在 24 小时内受控，Mercor 称已联系全部客户，但未披露事件性质与是否涉及数据泄露。此前 Forbes 报道 Google、Anthropic 先后暂停与 Mercor 的合作；Anthropic 表示没有证据显示其模型或客户数据受影响。Mercor 表示正招聘安全运营、检测与响应人员，并与 Palo Alto Networks、Mandiant 合作。

🔗 来源：[TechCrunch](https://techcrunch.com/2026/12/17/mercor-acknowledges-customers-paused-projects-after-security-incident/)

---

### 二、深度速览

#### 【AI 赋能防御】

Google 12 月 16 日发布的 Gemini Titanium 把 AI 漏洞挖掘推到“小时级”：五名研究人员在 48 小时提前访问窗口内用其发现并上报逾 100 个关键系统 0-day；在 Chromium 评估中检出 140 个此前未知漏洞，已验证漏洞数量为同级竞品的 5 倍，97% 以上用例生成的补丁质量更优；在 Google SecOps 的真实客户告警基准上准确率 85.2%、模拟事件根因识别 79.9%，处理速度为此前最高分模型的 2.3 倍。Google 同时强调 48 小时是测试窗口而非厂商修复时长，未披露具体产品、CVE 编号及是否已被利用，所有发现仍在负责任披露流程中。

🔗 来源：[Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) · [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/google-gemini-titanium-ai-model/)

Drupal 的 CVE-2026-154269 则是 AI 辅助漏洞发现直接进入在野利用的样本：Anthropic OSS Scanner 发现该 JSON:API 模块信息泄露漏洞，Drupal 发布补丁同日即确认在野利用。未认证攻击者可通过该模块读取受限数据；JSON:API 未启用的站点不受影响，已启用的站点应立即升级至 10.6.24、11.4.15、11.5.1 或 12.0.1，短期内无法升级可临时卸载该模块。Drupal Steward 只能阻断部分攻击向量，不能替代升级。

🔗 来源：[Drupal 安全公告](https://www.drupal.org/sa-core-2026-020) · [SecurityWeek](https://www.securityweek.com/second-anthropic-found-drupal-flaw-comes-under-attack/)

#### 【AI 系统风险】

Agentica 的沙箱逃逸把“提示注入 → 宿主机命令执行”串成完整路径：攻击者先在仓库中植入含 core.fsmonitor 配置的嵌套 Git 仓库，再通过提示注入让智能体将其添加为 gitlink，宿主执行 git status 时即触发 fsmonitor 命令，可读取沙箱外隐藏文件与凭据。使用 Agentica 的团队应升级至 1.6.6，并检查智能体可写工作区内是否存在异常嵌套仓库与 .git/config 中的 fsmonitor 配置。

🔗 来源：[GitHub Issue](https://github.com/shibing624/agentica/issues/47) · [CVE-2026-154724](https://www.cve.org/CVERecord?id=CVE-2026-154724)

Prism Coder 的问题在于智能体的“长期记忆”本身成为可被远程改写的攻击面：19.2.5 之前版本的 HTTP bridge 未做认证即把请求转发到内部 MCP 网关，能连到 bridge 的远程调用者可读取项目上下文并修改未来会话使用的项目记忆，等于在不碰模型的情况下向智能体持续投毒。暴露面排查应确认 bridge 是否仅监听本机或受控内网，并升级到 19.2.5、复核近期项目记忆变更。

🔗 来源：[GitHub 安全公告](https://github.com/dcostenco/prism-coder/security/advisories/GHSA-g3wf-5xg2-c4vh)

ARTEX 类 AOF 把入侵执行交给可并行、全天候的 AI 工作节点，ReliaQuest 在 2026 年 9–11 月的关键事件中已有三分之一涉及此类框架。其入口仍集中在未认证上传、代码注入、SQL 注入、未修漏洞和暴露的自动化主机，但进入后的发现、横向与窃密速度显著加快；由于 ARTEX 留下独特命名痕迹，狩猎方可据此回溯其行为。修复入口漏洞之外，还应同步吊销或轮换已泄露的数据库连接串、机器密钥与客户端密钥，否则攻击者仍可借凭据返回。

🔗 来源：[ReliaQuest](https://reliaquest.com/threat-research/threat-report/whats-trending-top-cyber-attacker-techniques-september-november-2026/) · [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/artexlike-frameworks-third/)

#### 【全球治理与标准】

本日该类别无可核实的重要更新，不强行补充。

---

### 三、今日趋势洞察

本期两条线索指向同一个速度差：Gemini Titanium 与 Anthropic OSS Scanner 让漏洞发现进入小时级，而 Drupal CVE-2026-154269 在补丁发布同日即被在野利用，ReliaQuest 数据也显示 ARTEX 类框架已占关键事件的三分之一。与此同时，Agentica、Prism Coder 和 Vertex AI 三个 9 分以上漏洞分别落在智能体沙箱、长期记忆与云服务代理凭据上，说明 AI 控制面正成为比模型本身更高价值的攻击目标。

---

### 四、企业行动清单

1. 立即盘点对外 Drupal 站点是否启用 JSON:API 模块，升级至 10.6.24、11.4.15、11.5.1 或 12.0.1；无法立即升级的先卸载该模块，并排查补丁发布前后的异常数据读取日志。
2. 将 Agentica 升级至 1.6.6，检查智能体可写工作区中的嵌套 .git 仓库与 core.fsmonitor 配置，并限制智能体对 Git 仓库元数据的写权限。
3. 排查 Prism Coder 是否低于 19.2.5，确认其 HTTP bridge 的网络暴露范围，升级后复核项目持久记忆是否被篡改。
4. 使用 ARTEX 类框架相关的检测线索（独特命名约定、whoami/systeminfo/nltest 发现命令、异常密钥读取）排查近三个月告警，并轮换近期暴露的数据库连接串与客户端密钥。
5. 核查 Mercor 事件对自有 AI 数据标注/评测流水线的影响，确认供应商访问范围、数据隔离与暂停项目的替代安排。