import { defineConfig } from 'vitepress'

const SITE = 'https://mindra.gonewx.com'

const sidebarAboutZh = [
  {
    text: '关于 Mindra',
    items: [
      { text: '常见问题', link: '/about/faq' },
      { text: '隐私政策', link: '/about/privacy-policy' },
      { text: '服务条款', link: '/about/terms-of-service' },
    ],
  },
]

const sidebarAboutEn = [
  {
    text: 'About Mindra',
    items: [
      { text: 'FAQ', link: '/en/about/faq' },
      { text: 'Privacy Policy', link: '/en/about/privacy-policy' },
      { text: 'Terms of Service', link: '/en/about/terms-of-service' },
    ],
  },
]

export default defineConfig({
  title: 'Mindra',
  description: 'Mindra - 专业的冥想与正念应用，帮助您找到内心的平静与专注。',

  srcExclude: ['**/README.md'],

  sitemap: {
    hostname: SITE,
  },

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      themeConfig: {
        nav: [
          { text: '首页', link: '/' },
          { text: '常见问题', link: '/about/faq' },
          { text: '隐私政策', link: '/about/privacy-policy' },
          { text: '服务条款', link: '/about/terms-of-service' },
        ],
        sidebar: {
          '/about/': sidebarAboutZh,
        },
        outline: { label: '本页目录' },
        docFooter: { prev: '上一篇', next: '下一篇' },
        returnToTopLabel: '回到顶部',
        langMenuLabel: '语言',
        darkModeSwitchLabel: '主题',
        sidebarMenuLabel: '菜单',
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'Mindra',
      description:
        'Mindra - A professional meditation and mindfulness app that helps you find inner calm and focus.',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'FAQ', link: '/en/about/faq' },
          { text: 'Privacy Policy', link: '/en/about/privacy-policy' },
          { text: 'Terms of Service', link: '/en/about/terms-of-service' },
        ],
        sidebar: {
          '/en/about/': sidebarAboutEn,
        },
      },
    },
  },
})
