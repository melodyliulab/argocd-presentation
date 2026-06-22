// Provide a lightweight ambient declaration if types for 'vue-i18n' are not installed
declare module 'vue-i18n'
import { createI18n } from 'vue-i18n'

export default ({ app }: any) => {
  const i18n = createI18n({
    legacy: false,
    locale: 'zh', // 初始默认语言
    messages: {
      en: {
        // shared
        btn: "🌐 切换为中文",
        footer: "Argo CD for Beginners",

        // Page 1 - Title
        title: "Brief Introduction to Argo CD",
        desc: "A GitOps Continuous Delivery tool for Kubernetes",
        subtitle: "Author: Song Liu",

        // Page 2 - The Problem
        p2_title: "The Problem: Manual Deployment is Risky",
        p2_lead: "Imagine updating a production system by hand, every time, for every server.",
        p2_item1_title: "Manual & error-prone",
        p2_item1_desc: "Engineers run commands by hand — one typo can break production.",
        p2_item2_title: "No single source of truth",
        p2_item2_desc: "Configs live on someone's laptop, a wiki, and the server itself — all different.",
        p2_item3_title: "Hard to track changes",
        p2_item3_desc: "Who changed what, when, and why? Often nobody can say for sure.",
        p2_item4_title: "Hard to undo",
        p2_item4_desc: "Rolling back a bad change means remembering exactly what it changed.",
        p2_takeaway: "💡 We need a way to deploy software that is repeatable, trackable, and reversible.",

        // Page 3 - GitOps Concept
        p3_title: "The Idea: GitOps",
        p3_lead: "GitOps means: Git is the single source of truth for how your system should look.",
        p3_step1: "1. Engineer commits the desired state",
        p3_step1_desc: "\"This app should run version 2.0, with 3 replicas\" — written as a file in Git.",
        p3_step2: "2. Git stores it as the source of truth",
        p3_step2_desc: "Every change is reviewed, versioned, and has a clear history — just like code.",
        p3_step3: "3. A tool keeps reality matching Git",
        p3_step3_desc: "Something constantly checks: does the live system match what Git says? If not, fix it.",
        p3_takeaway: "💡 That \"tool\" in step 3 is exactly what Argo CD does.",

        // Page 4 - How Argo CD Works
        p4_title: "How Argo CD Works",
        p4_lead: "Argo CD continuously compares Git (desired state) with Kubernetes (actual state).",
        p4_git_label: "Git Repository",
        p4_git_desc: "Desired state (YAML files)",
        p4_argocd_label: "Argo CD",
        p4_argocd_desc: "Watches & compares",
        p4_k8s_label: "Kubernetes Cluster",
        p4_k8s_desc: "Actual running state",
        p4_synced: "✅ In Sync",
        p4_outofsync: "⚠️ Out of Sync → Auto-fix",
        p4_takeaway: "💡 No more manual kubectl commands — Argo CD does the syncing for you.",

        // Page 5 - Key Benefits
        p5_title: "Why Teams Love Argo CD",
        p5_b1_title: "🔄 Automatic Sync",
        p5_b1_desc: "Detects drift and automatically restores the correct state.",
        p5_b2_title: "👀 Visual Dashboard",
        p5_b2_desc: "See exactly what's deployed and whether it matches Git, in a clear UI.",
        p5_b3_title: "⏪ Easy Rollback",
        p5_b3_desc: "Roll back to any previous Git commit in one click.",
        p5_b4_title: "📜 Full Audit Trail",
        p5_b4_desc: "Every change is a Git commit — who, what, when, why, all recorded.",
        p5_takeaway: "💡 Less manual work, fewer mistakes, full visibility.",

        // Page 6 - Summary
        p6_title: "Key Takeaways",
        p6_s1: "Manual deployments are slow and risky",
        p6_s2: "GitOps uses Git as the single source of truth",
        p6_s3: "Argo CD keeps your cluster automatically in sync with Git",
        p6_s4: "Result: faster, safer, more transparent deployments",
        p6_thanks: "Thank you! Questions welcome 🙌",
        p6_resources: "Learn more: <a href=\"https://argo-cd.readthedocs.io\" target=\"_blank\" rel=\"noopener noreferrer\">argo-cd.readthedocs.io</a>",
        p6_slides: "Slides: <a href=\"https://github.com/melodyliulab/argocd-presentation\" target=\"_blank\" rel=\"noopener noreferrer\">github.com/melodyliulab/argocd-presentation</a>"
      },
      zh: {
        // shared
        btn: "🌐 Switch to English",
        footer: "Argo CD 新手入门",

        // Page 1 - Title
        title: "Argo CD 简介",
        desc: "一款用于 Kubernetes 的 GitOps 持续交付工具",
        subtitle: "Author: Song Liu",

        // Page 2 - The Problem
        p2_title: "问题：手动部署风险很大",
        p2_lead: "想象一下，每次更新生产系统都要靠人工逐台操作。",
        p2_item1_title: "手动操作、容易出错",
        p2_item1_desc: "工程师手敲命令，一个打字错误就可能导致生产事故。",
        p2_item2_title: "没有统一的真相来源",
        p2_item2_desc: "配置散落在某人的笔记本、Wiki 文档和服务器上，且互不一致。",
        p2_item3_title: "变更难以追踪",
        p2_item3_desc: "谁改了什么、什么时候改的、为什么改？往往没人说得清楚。",
        p2_item4_title: "难以撤销",
        p2_item4_desc: "想回滚一个错误变更，得先想起来它到底改了哪些内容。",
        p2_takeaway: "💡 我们需要一种可重复、可追踪、可回滚的部署方式。",

        // Page 3 - GitOps Concept
        p3_title: "解决思路：GitOps",
        p3_lead: "GitOps 的核心理念：Git 是系统应该是什么样子的唯一真相来源。",
        p3_step1: "1. 工程师提交期望状态",
        p3_step1_desc: "「这个应用应该运行 2.0 版本，3 个副本」——以文件形式写入 Git。",
        p3_step2: "2. Git 作为真相来源保存它",
        p3_step2_desc: "每次变更都会被审查、记录版本、留下清晰历史——就像管理代码一样。",
        p3_step3: "3. 一个工具持续让现实匹配 Git",
        p3_step3_desc: "持续检查：实际运行的系统和 Git 里写的一致吗？不一致就自动修复。",
        p3_takeaway: "💡 第 3 步中的「工具」，正是 Argo CD 做的事。",

        // Page 4 - How Argo CD Works
        p4_title: "Argo CD 是如何工作的",
        p4_lead: "Argo CD 持续比对 Git（期望状态）与 Kubernetes（实际状态）。",
        p4_git_label: "Git 仓库",
        p4_git_desc: "期望状态（YAML 文件）",
        p4_argocd_label: "Argo CD",
        p4_argocd_desc: "监控并比对",
        p4_k8s_label: "Kubernetes 集群",
        p4_k8s_desc: "实际运行状态",
        p4_synced: "✅ 状态一致",
        p4_outofsync: "⚠️ 状态不一致 → 自动修复",
        p4_takeaway: "💡 不再需要手动敲 kubectl 命令——Argo CD 自动帮你同步。",

        // Page 5 - Key Benefits
        p5_title: "为什么团队都喜欢 Argo CD",
        p5_b1_title: "🔄 自动同步",
        p5_b1_desc: "检测到状态偏移后，自动恢复到正确状态。",
        p5_b2_title: "👀 可视化面板",
        p5_b2_desc: "在清晰的界面中查看部署内容，以及是否与 Git 一致。",
        p5_b3_title: "⏪ 轻松回滚",
        p5_b3_desc: "一键回滚到任意历史 Git 提交版本。",
        p5_b4_title: "📜 完整审计记录",
        p5_b4_desc: "每次变更都是一次 Git 提交——谁改的、改了什么、何时改的，全部留痕。",
        p5_takeaway: "💡 更少的手动操作，更少的失误，更高的透明度。",

        // Page 6 - Summary
        p6_title: "核心要点回顾",
        p6_s1: "手动部署既慢又有风险",
        p6_s2: "GitOps 把 Git 作为唯一真相来源",
        p6_s3: "Argo CD 让集群自动与 Git 保持同步",
        p6_s4: "结果：更快、更安全、更透明的部署流程",
        p6_thanks: "谢谢大家！欢迎提问 🙌",
        p6_resources: "了解更多：<a href=\"https://argo-cd.readthedocs.io\" target=\"_blank\" rel=\"noopener noreferrer\">argo-cd.readthedocs.io</a>",
        p6_slides: "Slides：<a href=\"https://github.com/melodyliulab/argocd-presentation\" target=\"_blank\" rel=\"noopener noreferrer\">github.com/melodyliulab/argocd-presentation</a>"
      }
    }
  })
  app.use(i18n)
}