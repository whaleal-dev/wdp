import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function getQuickRoutes() {
  return [
    {
      title: translate({
        id: 'homepage.route.whalealData.title',
        message: 'Whaleal Data',
      }),
      description: translate({
        id: 'homepage.route.whalealData.description',
        message: '安装部署、数据源配置、任务调度与运维手册。',
      }),
      to: '/docs/whaleal-data/',
    },
    {
      title: translate({
        id: 'homepage.route.mongoSync.title',
        message: 'mongo-sync（原 DDT）',
      }),
      description: translate({
        id: 'homepage.route.mongoSync.description',
        message: 'MongoDB 全量与增量同步手册，已合并至 mongo-sync 独立文档站。',
      }),
      href: 'https://docs.whaleal.com/mongo-sync/',
    },
  ];
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          <Translate id="homepage.title">WDP · Whaleal Data Platform 文档中心</Translate>
        </Heading>
        <p className="hero__subtitle">
          <Translate id="homepage.subtitle">
            {siteConfig.tagline ?? 'Whaleal Data Platform 安装、配置与使用手册'}
          </Translate>
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/whaleal-data/">
            <Translate id="homepage.startChinese">开始阅读中文手册</Translate>
          </Link>
          <a
            className="button button--outline button--secondary button--lg"
            href="/wdp/en/docs/whaleal-data/">
            <Translate id="homepage.englishDocs">English Docs</Translate>
          </a>
        </div>
      </div>
    </header>
  );
}

function QuickNavigation() {
  const quickRoutes = getQuickRoutes();
  return (
    <section className={styles.quickRoutes} aria-labelledby="quick-routes-heading">
      <div className="container">
        <Heading as="h2" id="quick-routes-heading">
          <Translate id="homepage.browseTitle">按产品进入</Translate>
        </Heading>
        <p className={styles.quickRoutesIntro}>
          <Translate id="homepage.browseIntro">覆盖 Whaleal Data 的安装部署、配置管理与运维手册。</Translate>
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
      description={translate({
        id: 'homepage.description',
        message: 'Whaleal Data Platform（WDP）文档子站：数据平台安装部署、使用手册与运维排障。',
      })}>
      <Head>
        <title>
          {translate({
            id: 'homepage.title',
            message: 'WDP · Whaleal Data Platform 文档中心',
          })}
        </title>
      </Head>
      <HomepageHeader />
      <main>
        <QuickNavigation />
      </main>
    </Layout>
  );
}
