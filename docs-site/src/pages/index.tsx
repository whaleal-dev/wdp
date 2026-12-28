import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Heading from '@theme/Heading';

import styles from './index.module.css';

const quickRoutes = [
  {
    title: 'Whaleal Data',
    description: '安装部署、数据源配置、任务调度与运维手册。',
    to: '/docs/zh/whaleal-data/',
  },
  {
    title: 'mongo-sync（原 DDT）',
    description: 'MongoDB 全量与增量同步手册，已合并至 mongo-sync 独立文档站。',
    href: 'https://docs.whaleal.com/mongo-sync/',
  },
  {
    title: 'Whaleal Messaging',
    description: '平台发信与 API 发信快速开始。',
    to: '/docs/zh/whaleal-jinmu-message-sender/quick-start-platform',
  },
  {
    title: 'Whaleal Support',
    description: '支持工作台相关文档与账户认证说明。',
    to: '/docs/zh/whaleal-support/',
  },
];

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          WDP · Whaleal Data Platform 文档中心
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/zh/">
            开始阅读中文手册
          </Link>
          <Link className="button button--outline button--secondary button--lg" to="/docs/en/">
            English Docs
          </Link>
        </div>
      </div>
    </header>
  );
}

function QuickNavigation() {
  return (
    <section className={styles.quickRoutes} aria-labelledby="quick-routes-heading">
      <div className="container">
        <Heading as="h2" id="quick-routes-heading">
          按产品进入
        </Heading>
        <p className={styles.quickRoutesIntro}>
          中文技术文档为主，覆盖安装部署、配置管理、消息发送与支持运维。
        </p>
        <div className={styles.quickRouteGrid}>
          {quickRoutes.map((route) =>
            'href' in route ? (
              <a className={styles.quickRoute} key={route.href} href={route.href}>
                <Heading as="h3">{route.title}</Heading>
                <p>{route.description}</p>
              </a>
            ) : (
              <Link className={styles.quickRoute} key={route.to} to={route.to}>
                <Heading as="h3">{route.title}</Heading>
                <p>{route.description}</p>
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="Whaleal Data Platform（WDP）文档子站：数据平台安装部署、使用手册、消息平台与支持运维。">
      <Head><title>WDP · Whaleal Data Platform 文档中心</title></Head>
      <HomepageHeader />
      <main>
        <QuickNavigation />
      </main>
    </Layout>
  );
}
