/**
 * 右上角中英文切换：保留 /wdp/docs/{zh,en} 双目录路由，按当前文档路径同页切换。
 * 纯链接实现，无 DOM mutation / observer，避免 hydration 副作用。
 */
import React from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useLocation} from '@docusaurus/router';
import styles from './localeSwitcher.module.css';

export default function LocaleSwitcher(): React.ReactElement {
  const {siteConfig} = useDocusaurusContext();
  const {pathname} = useLocation();
  const base = siteConfig.baseUrl.replace(/\/$/, '');
  const rel = pathname.startsWith(`${base}/`) ? pathname.slice(base.length) : pathname;
  const match = rel.match(/^\/docs\/(zh|en)(\/.*)?$/);
  const active = match?.[1] === 'en' ? 'en' : 'zh';
  const suffix = match?.[2] ?? '/';

  return (
    <div className={styles.switcher} role="group" aria-label="语言切换 / Language">
      <a
        href={`${base}/docs/zh${suffix}`}
        className={clsx(styles.option, active === 'zh' && styles.active)}
        aria-current={active === 'zh' ? 'true' : undefined}>
        中文
      </a>
      <span className={styles.divider} aria-hidden="true">
        /
      </span>
      <a
        href={`${base}/docs/en${suffix}`}
        className={clsx(styles.option, active === 'en' && styles.active)}
        aria-current={active === 'en' ? 'true' : undefined}>
        EN
      </a>
    </div>
  );
}
