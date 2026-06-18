import { createI18n } from 'vue-i18n'

export default ({ app }: any) => {
  const i18n = createI18n({
    legacy: false,
    locale: 'zh', // 初始默认语言
    messages: {
      en: {
        btn: '🌐 切换为中文',
        cover: {
          title: 'Argo CD: GitOps for Kubernetes',
          subtitle: 'A simple introduction for developers and operators',
          note: 'From code to cluster'
        },
        problem: {
          title: 'Why do we need Argo CD?',
          b1: 'Manual deployment is easy to make mistakes.',
          b2: 'Different environments often become inconsistent.',
          b3: 'It is hard to know what is really running in the cluster.'
        },
        gitops: {
          title: 'What is GitOps?',
          p1: 'GitOps means using Git as the source of truth for system state.',
          p2: 'If the code or configuration in Git changes, the cluster should be updated accordingly.',
          p3: 'Argo CD helps us watch the Git repository and keep the cluster in sync.'
        },
        how: {
          title: 'How does Argo CD work?',
          step1: 'You define the desired application state in Git.',
          step2: 'Argo CD reads the manifest and compares it with the cluster.',
          step3: 'Argo CD syncs the cluster when the Git state changes.'
        },
        why: {
          title: 'Why teams like it',
          b1: 'Clear and repeatable deployment process',
          b2: 'Easy rollback to a previous state',
          b3: 'Better auditability and visibility',
          b4: 'Less manual operation and fewer surprises'
        },
        workflow: {
          title: 'A typical workflow',
          p1: 'A developer updates YAML or code in Git, then submits a pull request.',
          p2: 'After review, Argo CD detects the change and brings the cluster to the desired state.'
        },
        links: {
          title: 'Key links'
        }
      },
      zh: {
        btn: '🌐 Switch to English',
        cover: {
          title: 'Argo CD：Kubernetes 上的 GitOps 工具',
          subtitle: '面向开发者和运维人员的入门介绍',
          note: '从代码到集群'
        },
        problem: {
          title: '为什么需要 Argo CD？',
          b1: '手动部署容易出错，步骤也容易漏掉。',
          b2: '不同环境之间常常会出现配置不一致。',
          b3: '很难快速确认集群里到底运行着什么。'
        },
        gitops: {
          title: '什么是 GitOps？',
          p1: 'GitOps 的核心思想是：把 Git 当作系统状态的唯一来源。',
          p2: '只要 Git 中的代码或配置发生变化，集群也应该随之变化。',
          p3: 'Argo CD 会持续观察 Git 仓库，并帮助保持集群与目标状态一致。'
        },
        how: {
          title: 'Argo CD 是怎么工作的？',
          step1: '你先把应用的目标状态写入 Git。',
          step2: 'Argo CD 读取配置，并和集群当前状态做对比。',
          step3: '当 Git 状态变化时，Argo CD 会执行同步。'
        },
        why: {
          title: '为什么团队会喜欢它',
          b1: '部署流程更清晰、更可重复',
          b2: '回滚到之前版本更容易',
          b3: '更容易审计和查看变更历史',
          b4: '减少手动操作，降低意外情况'
        },
        workflow: {
          title: '一个典型的工作流',
          p1: '开发者在 Git 中修改 YAML 或配置，并提交合并请求。',
          p2: '通过审核后，Argo CD 会检测变更，并把集群同步到期望状态。'
        },
        links: {
          title: '关键链接'
        }
      }
    }
  })
  app.use(i18n)
}