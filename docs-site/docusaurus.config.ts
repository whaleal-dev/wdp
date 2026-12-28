import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

/** 公开文档子站：https://docs.whaleal.com/wdp/ */
const siteUrl = process.env.DOCS_SITE_URL ?? 'https://docs.whaleal.com';
const siteBaseUrl = process.env.DOCS_SITE_BASE_URL ?? '/wdp/';

const config: Config = {
  title: 'WDP · Whaleal Data Platform',
  tagline: 'Whaleal Data Platform 安装、配置与使用手册',
  favicon: 'img/favicon.png',
  future: {v4: true},
  headTags: [
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'WDP · Whaleal Data Platform 文档中心',
        url: 'https://docs.whaleal.com/wdp/',
        inLanguage: 'zh-CN',
        description: 'Whaleal Data Platform（WDP）文档子站：数据平台安装部署、使用手册与运维排障。',
      }),
    },
    {
      // 百度统计（docs.whaleal.com 站点）：docs 域各站共用同一 ID。
      tagName: 'script',
      attributes: {},
      innerHTML: `var _hmt = _hmt || [];
if (location.hostname === 'docs.whaleal.com') {
(function() {
var hm = document.createElement("script");
hm.src = "https://hm.baidu.com/hm.js?a592df7e4a0c989182fad01e4332e365";
var s = document.getElementsByTagName("script")[0];
s.parentNode.insertBefore(hm, s);
})();
}`,
    },
  ],
  url: siteUrl,
  baseUrl: siteBaseUrl,
  organizationName: 'whaleal-dev',
  projectName: 'wdp',
  clientModules: [
    require.resolve('./src/client/analytics.ts'),
    require.resolve('./src/client/baidu-tongji.ts'),
  ],
  onBrokenLinks: 'throw',
  markdown: {
    format: 'md',
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans', 'en'],
    localeConfigs: {
      'zh-Hans': {label: '简体中文', htmlLang: 'zh-CN'},
      en: {label: 'English', htmlLang: 'en'},
    },
  },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          // 旧文档目录带 01-/02- 排序前缀，保留原路径作为 doc id，避免与 mkdocs nav 映射错位。
          numberPrefixParser: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          ignorePatterns: ['**/search'],
        },
      } satisfies Preset.Options,
    ],
  ],
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['zh', 'en'],
        indexDocs: true,
        indexBlog: false,
        docsRouteBasePath: 'docs',
        searchResultLimits: 10,
        searchResultContextMaxLength: 80,
      },
    ],
  ],
  themeConfig: {
    image: 'https://docs.whaleal.com/img/social-card.svg',
    navbar: {
      title: 'WDP · Whaleal Data Platform',
      logo: {
        alt: 'Whaleal',
        src: 'img/logo.svg',
      },
      items: [
        {type: 'search', position: 'right'},
        {type: 'localeDropdown', position: 'right'},
        {href: 'https://www.whaleal.com', label: '官网', position: 'right'},
        {href: 'https://console.whaleal.com', label: '控制台', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '文档',
          items: [
            {label: '中文手册', href: 'https://docs.whaleal.com/wdp/docs/whaleal-data/'},
            {label: 'English Docs', href: 'https://docs.whaleal.com/wdp/en/docs/whaleal-data/'},
            {label: '文档中心', href: 'https://docs.whaleal.com'},
          ],
        },
        {
          title: '资源',
          items: [
            {label: 'GitHub', href: 'https://github.com/whaleal-dev/wdp'},
            {label: 'Issues', href: 'https://github.com/whaleal-dev/wdp/issues'},
            {label: '仓库 README', href: 'https://github.com/whaleal-dev/wdp#readme'},
          ],
        },
        {
          title: '独立子站',
          items: [
            {label: 'quick-sms', href: 'https://docs.whaleal.com/quick-sms/'},
            {label: 'aihub', href: 'https://docs.whaleal.com/aihub/'},
            {label: 'mongo-sync', href: 'https://docs.whaleal.com/mongo-sync/'},
            {label: 'rds-sync', href: 'https://docs.whaleal.com/rds-sync/'},
            {label: 'mongo-analyzer', href: 'https://docs.whaleal.com/mongo-analyzer/'},
            {label: 'mongodb-exam-web', href: 'https://docs.whaleal.com/mongodb-exam-web/'},
            {label: 'wdp', href: 'https://docs.whaleal.com/wdp/'},
            {label: 'IELTS 雅思学习', href: 'https://ielts.whaleal.com/'},
          ],
        },
        {
          title: 'Whaleal 站点',
          items: [
            {label: '官网', href: 'https://www.whaleal.com'},
            {label: '产品', href: 'https://www.whaleal.com/zh/products/'},
            {label: '消息平台', href: 'https://www.whaleal.com/zh/platform/'},
            {label: '渠道集成', href: 'https://www.whaleal.com/zh/integrations/'},
            {label: '定价', href: 'https://www.whaleal.com/zh/pricing/'},
            {label: '帮助中心', href: 'https://www.whaleal.com/zh/help/cart/'},
            {label: '控制台', href: 'https://console.whaleal.com'},
            {label: '弃单挽回', href: 'https://www.whaleal.com/install/'},
          ],
        },
      ],
      copyright: `Copyright (c) ${new Date().getFullYear()} Whaleal. All rights reserved. · 沪ICP备16014802号-2`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['java', 'bash', 'json', 'properties', 'sql', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
