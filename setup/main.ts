import { createI18n } from 'vue-i18n'

export default ({ app }: any) => {
  const i18n = createI18n({
    legacy: false,
    locale: 'zh', // 初始默认语言
    messages: {
      en: {
        title: "What is Argo CD?",
        desc: "The GitOps Continuous Delivery tool for Kubernetes.",
        btn: "🌐 切换为中文"
      },
      zh: {
        title: "什么是 Argo CD？",
        desc: "用于 Kubernetes 的 GitOps 持续交付工具。",
        btn: "🌐 Switch to English"
      }
    }
  })
  app.use(i18n)
}