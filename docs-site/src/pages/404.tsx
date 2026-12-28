/**
 * 旧链接兼容：标准 i18n 迁移后，把旧 /wdp/docs/{zh,en}/... 自动导向新地址。
 * 已迁出模块按归位目标跳转；其余已移除页面回到 Whaleal Data 文档首页。
 */
import React, {useEffect} from 'react';
import Layout from '@theme/Layout';

function resolveRedirect(pathname: string): string | null {
  if (!pathname.startsWith('/wdp/docs/')) return null;
  let rest = pathname.slice('/wdp/docs/'.length); // zh/... | en/...
  const m = rest.match(/^(zh|en)(?:\/(.*))?$/);
  if (!m) return null;
  const lang = m[1];
  const tail = (m[2] ?? '').replace(/\/$/, '');
  const targetPrefix = lang === 'zh' ? '/wdp/docs' : '/wdp/en/docs';

  // 英文侧两处历史拼写差异对齐中文路径
  if (lang === 'en') {
    if (tail.includes('jdk-Installation-deployment')) {
      return `${targetPrefix}/${tail.replace('jdk-Installation-deployment', 'jdk-installation-deployment')}`;
    }
    if (tail.includes('rollback-records-statistics')) {
      return `${targetPrefix}/${tail.replace('rollback-records-statistics', 'roll-back-records-statistics')}`;
    }
  }
  if (tail.startsWith('whaleal-data')) {
    return tail ? `${targetPrefix}/${tail}` : `${targetPrefix}/whaleal-data/`;
  }
  if (tail.startsWith('whaleal-messaging')) {
    return 'https://docs.whaleal.com/docs/messaging/';
  }
  if (tail.startsWith('whaleal-support')) {
    return 'https://docs.whaleal.com/docs/support/';
  }
  if (tail.startsWith('whaleal-platform')) {
    return 'https://docs.whaleal.com/en/docs/platform/';
  }
  return `${targetPrefix}/whaleal-data/`;
}

export default function NotFound(): React.ReactElement {
  useEffect(() => {
    const target = resolveRedirect(window.location.pathname);
    if (target) window.location.replace(target);
  }, []);

  return (
    <Layout title="页面已迁移 / Page moved">
      <main className="container margin-vert--xl">
        <h1>页面已迁移</h1>
        <p>正在跳转到新地址，如未自动跳转请从导航栏进入 Whaleal Data 文档。</p>
      </main>
    </Layout>
  );
}
