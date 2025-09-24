import { defineConfig } from 'vitepress'


//region  搜索框配置
const search_config = {
  provider: 'local',
  options: {
    translations: {
      button: {
        buttonText: '搜索文档',
        buttonAriaLabel: '搜索文档',
      },
      modal: {
        noResultsText: '无法找到相关结果',
        resetButtonTitle: '清除查询条件',
        footer: {
          selectText: '选择',
          navigateText: '切换',
        },
      },
    },
  },
};

//region  侧边栏设置
const sidebar_config =[
      {
        text: '📺️准备',
        items: [
          { text: '1️⃣概念', link: '/dp/prepare/intro.md' },
          { text: '2️⃣安装', link: '/dp/prepare/install.md' },
          
        ]
      },
      {
        text: '📺️浏览器',
        items: [
          { text: '1️⃣连接', link: '/dp/browser_control/connect_browser.md' },
          { text: '2️⃣启动参数', link: '/dp/browser_control/browser_options.md' },
          { text: '3️⃣属性', link: '/dp/browser_control/browser_object.md' },
          { text: '4️⃣标签页', link: '/dp/browser_control/tabs.md' },
        ]
      },
      {
        text: '🌐网页',
        items: [
          { text: '1️⃣概述', link: '/dp/browser_control/pages.md' },
          { text: '2️⃣操作', link: '/dp/browser_control/page_operation.md' },
          { text: '2️⃣弹窗', link: '/dp/browser_control/page_operation.md' },
          { text: '3️⃣属性', link: '/dp/browser_control/get_page_info.md' },
        ]
      },
      {
        text: '💊元素',
        items: [
          {
            text: '1️⃣定位',
            items: [
              { text: '🔹概述', link: '/dp/browser_control/get_elements/intro.md' },
              { text: '🔹语法', link: '/dp/browser_control/get_elements/syntax.md' },
              { text: '🔹行为模式', link: '/dp/browser_control/get_elements/behavior.md' },
              { text: '🔹元素内查找', link: '/dp/browser_control/get_elements/find_in_object.md' },
              { text: '🔹速查表', link: '/dp/browser_control/get_elements/sheet.md' },
              { text: '🔹iframe', link: '/dp/browser_control/iframe.md' },
              { text: '🔹shadow_root', link: '/dp/browser_control/get_elements/find_in_object.md' },
            ]
          },
          { text: '2️⃣操作', link: '/dp/browser_control/ele_operation.md' },
          { text: '2️⃣属性', link: '/dp/browser_control/get_ele_info' },
          
        ]
      },
      {
        text: '🎧️监听',
        items: [
          { text: '1️⃣数据包', link: '/dp/browser_control/listener.md' },
          { text: '2️⃣控制台', link: '/dp/browser_control/console.md' },
        ]
      },
      {
        text: '📩上传下载',
        items: [
          { text: '1️⃣上传', link: '/dp/browser_control/upload.md' },
          { text: '2️⃣下载', link: '/dp/download/browser.md' },
        ]
      },
      {
        text: '🖼️截图',
        items: [
          { text: '1️⃣截图', link: '/dp/browser_control/screen.md' },
          { text: '2️⃣录像', link: '/dp/browser_control/screen.md' },
        ]
      },
      {
        text: '⏱️等待',
        items: [
          { text: '1️⃣自动等待', link: '/dp/browser_control/waiting.md' },
        ]
      },
    ]


 //region  导航栏
    const nav_config = [
      { text: 'Home', link: '/' },
      { text: '文档', link: '/dp/browser_control/intro.md' },
      { text: 'MCP', link: 'https://github.com/wxhzhwxhzh/DrissionPageMCP' }
    ]


// 主体设置
// https://vitepress.dev/reference/site-config
export default defineConfig({
  // base 设置成你的github仓库名
  base: '/dp_mirrors/',
  title: "DrissionPage文档(镜像站)",
  description: "A VitePress Site",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config

    // 设置搜索框的样式
    search: search_config,
    nav: nav_config,
    sidebar: sidebar_config,
    
    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})