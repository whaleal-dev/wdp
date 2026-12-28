/**
 * 全站包裹组件（Docusaurus theme Root）
 *
 * 职责：
 * 1. 挂载分析同意横幅（GA4 的注入与 SPA page_view 上报在 src/client/analytics.ts）。
 * 2. 为站外链接补 rel="noopener noreferrer nofollow"；自有域保持 dofollow。
 *    仅在属性值不同时写入，且不监听 <title>/DOM mutation，避免自激循环。
 */

import React, {useEffect} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useLocation} from '@docusaurus/router';
import ConsentBanner from '../components/ConsentBanner';

const EXTERNAL_REL = 'noopener noreferrer nofollow';

function isOwnDomain(host: string): boolean {
  return host === 'whaleal.com' || host.endsWith('.whaleal.com');
}

function applyExternalNofollow(): void {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="http://"], a[href^="https://"]').forEach(
    (anchor) => {
      let host = '';
      try {
        host = new URL(anchor.href).hostname.toLowerCase();
      } catch {
        return;
      }
      if (isOwnDomain(host)) return;
      if (anchor.rel !== EXTERNAL_REL) {
        anchor.rel = EXTERNAL_REL;
      }
    },
  );
}

export default function Root({children}: {children: React.ReactNode}): React.ReactElement {
  const {siteConfig} = useDocusaurusContext();
  const location = useLocation();

  useEffect(() => {
    // 每次 SPA 路由切换后补一次站外 nofollow，相等守卫保证不会重复写入。
    applyExternalNofollow();
  }, [location.pathname, siteConfig.baseUrl]);

  return (
    <>
      {children}
      <ConsentBanner />
    </>
  );
}
