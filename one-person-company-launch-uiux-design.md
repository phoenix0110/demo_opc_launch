# One Person Company Launch Demo｜UI/UX 设计稿

## 1. 产品定位

**产品一句话：**  
帮助 One Person Company / solo builder 将刚 vibe coding 完成的 GitHub 项目，在 24 小时内审核并部署到 public domain，返回一个可分享的产品链接。

**核心用户：**
- 一人公司创始人
- 独立开发者
- vibe coding 用户
- 已经做出 MVP，但不知道如何发布到公域的人

**页面目标：**  
作为引流页面，让用户在 3 秒内理解：

> 我只需要粘贴 GitHub 链接，剩下的发布流程有人帮我完成。

---

## 2. 核心 UX 逻辑

页面只表达一个主流程，避免复杂分支：

```text
用户提供 GitHub 链接
        ↓
系统 24 小时内审核并部署到 public domain
        ↓
系统返回可分享的 public domain 链接
```

**设计原则：**
1. **单一动作**：页面主操作只有一个——粘贴 GitHub 链接。
2. **降低心理负担**：不强调部署、服务器、域名、CI/CD 等技术细节。
3. **明确时间承诺**：突出“24 小时内完成审核与部署”。
4. **结果导向**：用户最终拿到的是“可分享链接”，而不是一堆配置说明。
5. **引流优先**：先让用户提交 repo，不在首屏制造注册、定价、配置等阻力。

---

## 3. 页面信息架构

### 首屏结构

```text
顶部导航
- Logo / 产品名
- How it works
- Examples / FAQ，可选
- Submit repo CTA

Hero 区
- 主标题
- 副标题
- GitHub 链接输入框
- 主 CTA 按钮
- 24h 信任提示

流程说明区
- Step 1: Paste GitHub link
- Step 2: We review & deploy in 24h
- Step 3: Get a shareable public link

结果预期区
- Public domain link preview
- 可分享、可访问、可用于用户测试

FAQ / 信任区
- 支持什么类型项目？
- 24 小时内会做什么？
- 是否需要我配置域名？
```

---

## 4. 推荐首屏文案

### 英文主视觉版本

**Hero Title:**

> Paste your GitHub repo.  
> Get a public product link.

**Subtitle:**

> Built for one-person companies turning vibe-coded projects into real, shareable products. Submit your GitHub link and we’ll review, deploy, and return a public domain link within 24 hours.

**Input Placeholder:**

> https://github.com/yourname/your-product

**CTA:**

> Submit repo

**Trust note:**

> Review + deployment completed within 24 hours.

---

### 中文辅助版本

**主标题：**

> 粘贴 GitHub 链接，获得可分享的产品地址。

**副标题：**

> 面向 One Person Company 的轻量发布服务。你只需提交刚开发好的 GitHub 项目，我们将在 24 小时内完成审核与部署，并返回一个 public domain 链接。

**CTA：**

> 提交 GitHub 链接

---

## 5. 视觉方向

### 关键词

- 简洁
- 大气
- 可信
- 面向创作者
- 从代码到上线
- 低门槛
- 高确定性

### 推荐设计风格

**Refined Minimal / Founder Tool Aesthetic**

不是传统 SaaS 的蓝白模板，也不是过度 AI 感的炫彩渐变，而是更像一个给独立创始人的高质量发布工具：克制、清晰、有轻微工程感。

### 色彩建议

| 用途 | 颜色 | 说明 |
|---|---|---|
| 主背景 | Warm Off-white `#F7F3EA` | 比纯白更温和，有高级感 |
| 主文字 | Deep Ink `#111310` | 强阅读性 |
| 辅助文字 | Muted Gray `#6E736A` | 降低信息噪音 |
| 主强调色 | Launch Orange `#FF6A2A` | 表达发布、行动、能量 |
| 成功状态 | Public Green `#176B4D` | 表达上线、可访问 |
| 辅助高亮 | Soft Lime `#DDFB66` | 少量用于标签或状态提示 |
| 边框 | Ink 12% | 保持轻盈 |

### 字体建议

- 英文标题：`Instrument Serif` / `Canela` / `Editorial New`
- 英文正文：`Manrope` / `Suisse Intl` / `Neue Haas Grotesk`
- 中文：`Noto Serif SC` 用于少量标题，`Noto Sans SC` 用于正文

**字体气质：**  
标题用轻微 editorial 感，传递“这不是普通部署工具，而是面向 founder 的 launch service”。正文保持理性清晰。

---

## 6. 首屏布局设计

### Layout Concept

采用左右分栏：

```text
左侧：认知建立
- Eyebrow: For one-person companies
- 大标题
- 简短解释
- 信任提示

右侧：行动卡片
- GitHub 输入框
- CTA
- 3-step 状态流程
- 24h promise
```

### Wireframe

```text
┌────────────────────────────────────────────────────────────┐
│ Logo                                       How it works CTA │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  For one-person companies          ┌────────────────────┐  │
│                                    │ Submit your repo    │  │
│  Paste GitHub.                     │                    │  │
│  Get public.                       │ [ GitHub URL     ] │  │
│                                    │ [ Submit repo    ] │  │
│  Turn your vibe-coded product      │                    │  │
│  into a public link in 24h.        │ 1 Paste link       │  │
│                                    │ 2 Review & deploy  │  │
│  No server setup.                  │ 3 Receive link     │  │
│  No deployment maze.               └────────────────────┘  │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

### 关键视觉元素

1. **行动卡片突出**  
   输入框和按钮必须是首屏最明显的交互区域。

2. **流程内嵌在卡片里**  
   用户提交前就能看到后续会发生什么，降低不确定性。

3. **24h 标签固定可见**  
   如：`Reviewed & deployed within 24h`。

4. **Public link preview**  
   即使是 demo，也可以展示一个示意结果：
   `https://your-product.launch.example`

---

## 7. 交互设计

### 默认状态

输入框为空，placeholder 展示 GitHub repo 示例。

```text
[ https://github.com/yourname/your-product ] [ Submit repo ]
```

### 输入中状态

- 输入框边框微亮
- CTA 保持可点击
- 可以在输入框下方出现轻量提示：

> Paste a public GitHub repository link. No deployment config required.

### 错误状态

当链接不是 GitHub repo：

> Please paste a valid GitHub repository URL.

错误提示不要吓人，用轻量 inline message。

### 成功提交状态

提交后，页面不跳走，行动卡片切换为确认状态：

```text
Repo received

We’ll review and deploy your project within 24 hours.
You’ll receive a public domain link once it’s ready.

Status:
✓ GitHub link received
• Review in progress
• Deployment pending
```

### 完成状态 / Demo 展示状态

Demo 中可以展示未来完成后的状态：

```text
Your public link is ready
https://your-product.public.app

[ Open product ] [ Copy link ]
```

---

## 8. 页面模块设计

### Module A｜Hero + Submit Card

**目的：** 完成转化。  
**优先级：最高。**

内容：
- 产品一句话
- GitHub repo 输入框
- 提交按钮
- 24h promise
- 3-step mini flow

---

### Module B｜How It Works

**目的：** 用极少内容解释服务流程。

```text
1. Paste your GitHub repo
No setup forms. No cloud configuration.

2. We review and deploy
We check the project and publish it to a public domain within 24h.

3. Share your product link
Send it to users, communities, investors, or early customers.
```

设计建议：三张横向步骤卡片，每张只放一句主文案和一句解释。

---

### Module C｜Why This Exists

**目的：** 打中用户痛点。

标题：

> Vibe coding gets you a product. We get it into the world.

要点：
- 很多 solo builder 能做出 demo，但卡在发布、部署、域名、分享。
- 产品发布不应该成为一人公司的阻碍。
- 用户真正需要的是一个可以被别人访问的链接。

---

### Module D｜Result Preview

**目的：** 强化最终收益。

展示一张结果卡片：

```text
Public product link
https://demo-name.public.app

Ready to share with:
- Early users
- Communities
- Potential customers
- Investors / partners
```

---

### Module E｜FAQ

建议保留 4 个问题即可：

1. **我需要自己买域名吗？**  
   不需要。Demo 阶段我们会提供 public domain 链接。

2. **24 小时内具体做什么？**  
   基础审核、运行检查、部署处理，并返回访问链接。

3. **支持什么项目？**  
   优先支持标准 Web 项目，例如 Next.js、React、Vue、静态站点等。

4. **提交后我需要做什么？**  
   等待审核结果即可；如果项目缺少运行信息，我们会提示补充。

---

## 9. UX Copy 原则

### 应该使用的表达

- Paste your GitHub repo
- We review and deploy
- Get a public product link
- Ready to share
- No deployment setup required
- Built for solo builders

### 避免使用的表达

- CI/CD pipeline
- Kubernetes
- Cloud infra
- DNS configuration
- Build artifact
- Runtime environment

原因：这些词会增加用户心理负担，不适合作为引流页首屏语言。

---

## 10. 转化路径

### Primary CTA

`Submit repo`

### Secondary CTA

`See how it works`

### 转化漏斗

```text
进入页面
  ↓
理解一句话价值
  ↓
看到 GitHub 输入框
  ↓
确认 24h promise
  ↓
提交 repo
  ↓
等待 public link
```

页面不应该要求用户先注册。提交后再引导登录、邮箱或联系方式更合理。

---

## 11. Demo 版本范围

为了保持 demo 简洁，第一版只需要：

### 必须有

- Hero 主标题
- GitHub repo 输入框
- Submit CTA
- 3-step 流程说明
- 24h promise
- 提交成功状态
- public link preview

### 暂时不需要

- 用户系统
- 支付
- 项目 dashboard
- 多项目管理
- 复杂部署日志
- 技术配置页面

---

## 12. 推荐页面最终结构

```text
Landing Page

1. Header
   - Logo
   - How it works
   - Submit repo

2. Hero
   - Paste GitHub. Get public.
   - 简短说明
   - GitHub 输入框
   - Submit repo CTA
   - 24h promise

3. Three-step Process
   - Paste repo
   - Review & deploy
   - Receive public link

4. Why It Matters
   - From vibe coding to public launch
   - Avoid deployment complexity

5. Result Preview
   - Public link card
   - Copy / Open actions

6. FAQ
   - 4 个关键问题

7. Final CTA
   - Submit your GitHub repo
```

---

## 13. 设计验收标准

这个页面设计是否成功，可以用以下标准判断：

- 用户 3 秒内能否明白：只要粘贴 GitHub 链接？
- 用户是否能立刻看到输入框？
- 24 小时承诺是否足够明显？
- 用户是否知道最终会得到一个 public domain 链接？
- 页面是否避免了部署相关复杂术语？
- 是否没有多余流程阻碍提交？
- 视觉是否简洁、大气、可信？

---

## 14. 推荐主视觉定稿方向

**Final Direction:**

> 一个为 One Person Company 设计的“Launch Concierge”页面。

它不是普通云部署工具，而是一个把复杂发布流程隐藏起来的产品化服务。页面要传达：

```text
你负责创造产品。
我们负责把它带到公域。
```

首屏应极度聚焦：

```text
Paste GitHub.
Get public.
```
