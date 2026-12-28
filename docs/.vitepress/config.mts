import { defineConfig } from 'vitepress'

const sharedSidebar = [
  {
    text: '中转站',
    collapsed: false,
    items: [
      { text: '中转站充值', link: '/guide/hub/exchange-balance' },
      { text: '中转站密钥使用教程', link: '/guide/hub/api-key-use' },
      { text: 'CC Switch使用教程', link: '/guide/hub/ccs-tutorial' },
      { text: 'CPA 与 CPA Manager Plus 一体化部署教程', link: '/guide/hub/CPA-Manager-Plus-start' },
      { text: 'GPT 反代教程：使用 Cockpit 导入账号并启动 API 服务', link: '/guide/hub/gpt-reProxy' },
      { text: 'GPT 文生图/图生图教程', link: '/guide/hub/generator-image' },
    ],
  },
  {
    text: 'Chat GPT',
    collapsed: false,
    items: [
      { text: 'GPT Pro20x拼车', link: '/chatGPT/ridder' },
      { text: 'GPT 封号后的申诉措施', link: '/chatGPT/appeal-tutorial' },
      { text: 'GPT 登录凭证详解：AT、RT、Session 与 JSON 文件的生命周期', link: '/chatGPT/auth-credentials' },
    ],
  },
  {
    text: 'Claude',
    collapsed: false,
    items: [
      { text: 'Claude降低封号', link: '/claude/' },
    ],
  },
  {
    text: 'Gemini',
    collapsed: false,
    items: [
      { text: 'Gemini 订阅充值与 Cookie 导出教程', link: '/gemini/recharge-tutorial' },
    ],
  },
]

export default defineConfig({
  lang: 'zh-CN',
  title: '呱呱 AI 使用文档',
  description: '产品使用教程与常见问题',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/images/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#ffffff' }],
  ],

  themeConfig: {
    logo: {
      src: '/images/logo.svg',
      alt: '呱呱 AI',
    },
    siteTitle: '呱呱 AI 文档',

    sidebar: sharedSidebar,

    outline: {
      label: '本页目录',
      level: [2, 3],
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    lastUpdated: {
      text: '最后更新',
      formatOptions: {
        dateStyle: 'medium',
        timeStyle: 'short',
      },
    },

    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '文档目录',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
  },
})
