/** 侧边栏真源：中文文档与 English Docs 两组，对应 docs/zh 与 docs/en 目录。 */
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
  {
    "type": "category",
    "label": "中文文档",
    "collapsed": false,
    "items": [
      "zh/index",
      {
        "type": "category",
        "label": "Whaleal Data",
        "collapsed": true,
        "items": [
          "zh/whaleal-data/index",
          {
            "type": "category",
            "label": "安装部署",
            "collapsed": true,
            "items": [
              "zh/whaleal-data/installation-deployment/installation-requirements",
              "zh/whaleal-data/installation-deployment/jdk-installation-deployment",
              "zh/whaleal-data/installation-deployment/mysql-installation-deployment",
              "zh/whaleal-data/installation-deployment/nginx-installation-deployment",
              "zh/whaleal-data/installation-deployment/redis-installation-deployment",
              "zh/whaleal-data/installation-deployment/zookeeper-installation-deployment",
              "zh/whaleal-data/installation-deployment/whaleal-data-installation-deployment"
            ]
          },
          {
            "type": "category",
            "label": "Whaleal Data 使用手册",
            "collapsed": true,
            "items": [
              {
                "type": "category",
                "label": "登录页面",
                "collapsed": true,
                "items": [
                  "zh/whaleal-data/user-manual/login-page/user-first-login",
                  "zh/whaleal-data/user-manual/login-page/user-registration"
                ]
              },
              "zh/whaleal-data/user-manual/homepage-display/homepage-display",
              {
                "type": "category",
                "label": "配置管理",
                "collapsed": true,
                "items": [
                  "zh/whaleal-data/user-manual/configuration-management/data-source-management",
                  "zh/whaleal-data/user-manual/configuration-management/destination-source-management",
                  "zh/whaleal-data/user-manual/configuration-management/table-job-configuration",
                  "zh/whaleal-data/user-manual/configuration-management/task-configuration"
                ]
              },
              {
                "type": "category",
                "label": "任务管理",
                "collapsed": true,
                "items": [
                  "zh/whaleal-data/user-manual/task-management/task-scheduling",
                  "zh/whaleal-data/user-manual/task-management/warm-task-monitoring",
                  "zh/whaleal-data/user-manual/task-management/cold-task-monitoring",
                  "zh/whaleal-data/user-manual/task-management/s3-task-monitoring"
                ]
              },
              {
                "type": "category",
                "label": "归档管理",
                "collapsed": true,
                "items": [
                  "zh/whaleal-data/user-manual/archive-management/cold-task-log-query",
                  "zh/whaleal-data/user-manual/archive-management/file-inspection-management",
                  "zh/whaleal-data/user-manual/archive-management/file-full-text-search"
                ]
              },
              {
                "type": "category",
                "label": "系统管理",
                "collapsed": true,
                "items": [
                  "zh/whaleal-data/user-manual/system-management/user-management",
                  "zh/whaleal-data/user-manual/system-management/role-management",
                  "zh/whaleal-data/user-manual/system-management/menu-management",
                  "zh/whaleal-data/user-manual/system-management/system-settings",
                  "zh/whaleal-data/user-manual/system-management/operation-log",
                  "zh/whaleal-data/user-manual/system-management/error-log"
                ]
              },
              {
                "type": "category",
                "label": "统计报表",
                "collapsed": true,
                "items": [
                  "zh/whaleal-data/user-manual/statistical-reports/table-job-execution-statistics",
                  "zh/whaleal-data/user-manual/statistical-reports/abnormal-job-execution-statistics",
                  "zh/whaleal-data/user-manual/statistical-reports/system-access-statistics",
                  "zh/whaleal-data/user-manual/statistical-reports/roll-back-records-statistics",
                  "zh/whaleal-data/user-manual/statistical-reports/job-details",
                  "zh/whaleal-data/user-manual/statistical-reports/data-historical-flow"
                ]
              }
            ]
          },
          {
            "type": "category",
            "label": "用例",
            "collapsed": true,
            "items": [
              "zh/whaleal-data/use-case/user-registration",
              "zh/whaleal-data/use-case/user-login",
              "zh/whaleal-data/use-case/add-data-source",
              "zh/whaleal-data/use-case/add-destination-source",
              "zh/whaleal-data/use-case/add-warm-data-full-load-job",
              "zh/whaleal-data/use-case/add-cold-data-full-load-job",
              "zh/whaleal-data/use-case/add-s3-full-load-job",
              "zh/whaleal-data/use-case/add-warm-data-incremental-job",
              "zh/whaleal-data/use-case/add-cold-data-incremental-job",
              "zh/whaleal-data/use-case/add-s3-incremental-job",
              "zh/whaleal-data/use-case/create-single-task",
              "zh/whaleal-data/use-case/create-manual-task",
              "zh/whaleal-data/use-case/create-loop-task",
              "zh/whaleal-data/use-case/task-execution-monitoring",
              "zh/whaleal-data/use-case/retry-abnormal-task",
              "zh/whaleal-data/use-case/abnormal-task-feedback",
              "zh/whaleal-data/use-case/system-delete-source-data",
              "zh/whaleal-data/use-case/manually-delete-source-data",
              "zh/whaleal-data/use-case/cold-data-write-back",
              "zh/whaleal-data/use-case/cold-data-full-text-search",
              "zh/whaleal-data/use-case/smtp-config",
              "zh/whaleal-data/use-case/warm-job-demo",
              "zh/whaleal-data/use-case/cold-work-demo",
              "zh/whaleal-data/use-case/s3-job-demo"
            ]
          }
        ]
      },
      {
        "type": "category",
        "label": "Document Data Transfer",
        "collapsed": true,
        "items": [
          "zh/document-data-transfer/index",
          {
            "type": "category",
            "label": "概述",
            "collapsed": true,
            "items": [
              "zh/document-data-transfer/introduction/architecture",
              "zh/document-data-transfer/introduction/customer-case"
            ]
          },
          {
            "type": "category",
            "label": "安装",
            "collapsed": true,
            "items": [
              "zh/document-data-transfer/install/requirement",
              "zh/document-data-transfer/install/installation",
              "zh/document-data-transfer/install/quick-start",
              "zh/document-data-transfer/install/configuring"
            ]
          },
          {
            "type": "category",
            "label": "用例",
            "collapsed": true,
            "items": [
              "zh/document-data-transfer/use-case/functional-test",
              "zh/document-data-transfer/use-case/full-test",
              "zh/document-data-transfer/use-case/real-time-test",
              "zh/document-data-transfer/use-case/mongodb-version"
            ]
          }
        ]
      },
      {
        "type": "category",
        "label": "Whaleal Messaging",
        "collapsed": true,
        "items": [
          {
            "type": "category",
            "label": "快速开始",
            "collapsed": true,
            "items": [
              "zh/whaleal-jinmu-message-sender/quick-start-platform",
              "zh/whaleal-jinmu-message-sender/quick-start-api"
            ]
          },
          "zh/whaleal-jinmu-message-sender/platform-usage",
          "zh/whaleal-jinmu-message-sender/video-tutorial",
          "zh/whaleal-jinmu-message-sender/api",
          "zh/whaleal-jinmu-message-sender/sender-id",
          "zh/whaleal-jinmu-message-sender/buyNum",
          "zh/whaleal-jinmu-message-sender/question-answer",
          "zh/whaleal-jinmu-message-sender/home-page"
        ]
      },
      {
        "type": "category",
        "label": "Whaleal Support",
        "collapsed": true,
        "items": [
          "zh/whaleal-support/index",
          "zh/whaleal-support/user-manual/login",
          "zh/whaleal-support/user-manual/create-case-according-to-sla",
          "zh/whaleal-support/user-manual/case-list",
          "zh/whaleal-support/user-manual/case-details",
          "zh/whaleal-support/user-manual/production-document",
          "zh/whaleal-support/user-manual/notification",
          "zh/whaleal-support/user-manual/address-list"
        ]
      },
      {
        "type": "category",
        "label": "Cloud Warn Usage",
        "collapsed": true,
        "items": [
          "zh/cloud-warn-usage/readme"
        ]
      },
      {
        "type": "category",
        "label": "Whaleal Account",
        "collapsed": true,
        "items": [
          "zh/whaleal-account/oauth2/oauth2",
          "zh/whaleal-account/user-manual/login",
          "zh/whaleal-account/user-manual/register",
          "zh/whaleal-account/user-manual/password-reset",
          "zh/whaleal-account/user-manual/client",
          "zh/whaleal-account/user-manual/organization",
          "zh/whaleal-account/user-manual/user-info"
        ]
      },
      {
        "type": "category",
        "label": "Mars",
        "collapsed": true,
        "items": [
          "zh/mars/entity",
          "zh/mars/native",
          "zh/mars/spring",
          "zh/mars/aggregation",
          "zh/mars/change-stream",
          "zh/mars/command",
          "zh/mars/crud",
          "zh/mars/function",
          "zh/mars/grid-file-system",
          "zh/mars/indexes",
          "zh/mars/log",
          "zh/mars/monitor",
          "zh/mars/transaction",
          "zh/mars/performance",
          "zh/mars/question-answer"
        ]
      },
      {
        "type": "category",
        "label": "补充文档",
        "collapsed": true,
        "items": [
          "zh/whaleal-account/readme",
          "zh/whaleal-jinmu-message-sender/buyNumForVonage",
          "zh/whaleal-jinmu-message-sender/index",
          "zh/whaleal-jinmu-message-sender/module/api-bak",
          "zh/whaleal-jinmu-message-sender/module/balance-transfer",
          "zh/whaleal-jinmu-message-sender/module/configure",
          "zh/whaleal-jinmu-message-sender/module/information",
          "zh/whaleal-jinmu-message-sender/module/module",
          "zh/whaleal-jinmu-message-sender/module/open-account",
          "zh/whaleal-jinmu-message-sender/platform-layout-introduction",
          "zh/whaleal-jinmu-message-sender/platform-overview",
          "zh/whaleal-jinmu-message-sender/work"
        ]
      }
    ]
  },
  {
    "type": "category",
    "label": "English Docs",
    "collapsed": false,
    "items": [
      "en/index",
      {
        "type": "category",
        "label": "Whaleal Platform",
        "collapsed": true,
        "items": [
          "en/whaleal-platform/index",
          {
            "type": "category",
            "label": "Whaleal Overview",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/01-whaleal-overview/01-whaleal-architecture",
              "en/whaleal-platform/01-whaleal-overview/02-example-deployment",
              "en/whaleal-platform/01-whaleal-overview/03-quick-start-on-premise",
              "en/whaleal-platform/01-whaleal-overview/04-quick-start-on-marketplace"
            ]
          },
          {
            "type": "category",
            "label": "Install Whaleal",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/02-install-whaleal/01-installation-checklist",
              "en/whaleal-platform/02-install-whaleal/02-hardware-and-software-requirements",
              {
                "type": "category",
                "label": "Install Whaleal",
                "collapsed": true,
                "items": [
                  "en/whaleal-platform/02-install-whaleal/03-install-whaleal/01-install-whaleal-in-aws-marketplace",
                  "en/whaleal-platform/02-install-whaleal/03-install-whaleal/02-install-whaleal-in-docker",
                  "en/whaleal-platform/02-install-whaleal/03-install-whaleal/03-on-premise-install-whaleal"
                ]
              }
            ]
          },
          {
            "type": "category",
            "label": "Projects",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/03-projects/01-projects-overview"
            ]
          },
          {
            "type": "category",
            "label": "Create Deployment",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/04-create-deployment/01-deployment-prerequisites",
              {
                "type": "category",
                "label": "Add EC2",
                "collapsed": true,
                "items": [
                  "en/whaleal-platform/04-create-deployment/02-add-ec2/01-resource-quota",
                  "en/whaleal-platform/04-create-deployment/02-add-ec2/02-subscribe-agent",
                  "en/whaleal-platform/04-create-deployment/02-add-ec2/03-manually-add-agent"
                ]
              },
              "en/whaleal-platform/04-create-deployment/03-add-k8s-cluster",
              "en/whaleal-platform/04-create-deployment/04-deploy-standalone",
              "en/whaleal-platform/04-create-deployment/05-deploy-replica-set",
              "en/whaleal-platform/04-create-deployment/06-deploy-sharded-cluster",
              "en/whaleal-platform/04-create-deployment/07-deploy-existing-cluster"
            ]
          },
          {
            "type": "category",
            "label": "Manage Deployments",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/05-manage-deployments/01-view-all-clusters",
              "en/whaleal-platform/05-manage-deployments/02-edit-deployment-configuration",
              "en/whaleal-platform/05-manage-deployments/03-edit-replica-sets",
              "en/whaleal-platform/05-manage-deployments/04-sharded-cluster-operations",
              "en/whaleal-platform/05-manage-deployments/05-stop-managing-and-or-monitoring-one-deployment",
              "en/whaleal-platform/05-manage-deployments/06-mongodb-operation"
            ]
          },
          {
            "type": "category",
            "label": "Monitor",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/06-monitor/01-monitoring-instructions",
              "en/whaleal-platform/06-monitor/02-usage-monitoring",
              "en/whaleal-platform/06-monitor/03-monitoring-indicator-details"
            ]
          },
          {
            "type": "category",
            "label": "Backup and Restore",
            "collapsed": true,
            "items": [
              {
                "type": "category",
                "label": "Backup",
                "collapsed": true,
                "items": [
                  "en/whaleal-platform/07-backup-and-restore/01-backup/01-create-repository",
                  "en/whaleal-platform/07-backup-and-restore/01-backup/02-backup-operations"
                ]
              },
              "en/whaleal-platform/07-backup-and-restore/02-restore",
              {
                "type": "category",
                "label": "Mirrored MongoDB Data",
                "collapsed": true,
                "items": [
                  "en/whaleal-platform/07-backup-and-restore/03-mirrored-mongodb-data/01-through-mongodb-tools",
                  "en/whaleal-platform/07-backup-and-restore/03-mirrored-mongodb-data/02-through-ddt"
                ]
              }
            ]
          },
          {
            "type": "category",
            "label": "Security",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/08-security/01-configure-firewall-to-access-whaleal",
              {
                "type": "category",
                "label": "Secure MongoDB Deployments with Authentication",
                "collapsed": true,
                "items": [
                  "en/whaleal-platform/08-security/02-secure-mongodb-deployments-with-authentication/01-mongodb-access-control",
                  "en/whaleal-platform/08-security/02-secure-mongodb-deployments-with-authentication/02-enable-username-password-authentication",
                  "en/whaleal-platform/08-security/02-secure-mongodb-deployments-with-authentication/03-enable-x509-authentication",
                  "en/whaleal-platform/08-security/02-secure-mongodb-deployments-with-authentication/04-manage-mongodb-users-and-roles",
                  "en/whaleal-platform/08-security/02-secure-mongodb-deployments-with-authentication/05-configure-and-deploy-auditing"
                ]
              }
            ]
          },
          {
            "type": "category",
            "label": "Alert",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/09-alert/01-host-alert",
              "en/whaleal-platform/09-alert/02-mongodb-alert",
              "en/whaleal-platform/09-alert/03-project-alert"
            ]
          },
          {
            "type": "category",
            "label": "Diagnose",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/10-diagnose/01-cluster-info",
              "en/whaleal-platform/10-diagnose/02-cluster-health",
              "en/whaleal-platform/10-diagnose/03-performance",
              "en/whaleal-platform/10-diagnose/04-log-visualization",
              "en/whaleal-platform/10-diagnose/05-explore-data"
            ]
          },
          {
            "type": "category",
            "label": "Audit",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/11-audit/01-audit-overview"
            ]
          },
          {
            "type": "category",
            "label": "Account",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/12-account-wap/01-user-center",
              "en/whaleal-platform/12-account-wap/02-user-management",
              "en/whaleal-platform/12-account-wap/03-account-configuration"
            ]
          },
          {
            "type": "category",
            "label": "Settings",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/13-settings/01-mongodb-package",
              "en/whaleal-platform/13-settings/02-smtp-configuration",
              "en/whaleal-platform/13-settings/03-collection-granularity",
              "en/whaleal-platform/13-settings/04-kubernetes-settings",
              "en/whaleal-platform/13-settings/05-s3-configuration",
              "en/whaleal-platform/13-settings/06-version-information"
            ]
          },
          {
            "type": "category",
            "label": "Support",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/14-support/01-cluster-inspection"
            ]
          },
          {
            "type": "category",
            "label": "Administrator Whaleal",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/15-administrator-whaleal/01-start-and-stop-whaleal-application",
              "en/whaleal-platform/15-administrator-whaleal/02-integration-with-prometheus"
            ]
          },
          {
            "type": "category",
            "label": "Troubleshooting",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/16-troubleshooting/01-ec2-and-k8s",
              "en/whaleal-platform/16-troubleshooting/02-mongodb-monitoring",
              "en/whaleal-platform/16-troubleshooting/03-mongodb-upgrade-downgrade",
              "en/whaleal-platform/16-troubleshooting/04-backup-and-restore-troubleshooting"
            ]
          },
          {
            "type": "category",
            "label": "Frequently Asked Questions",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/17-frequently-asked-questions/01-wap-faq",
              "en/whaleal-platform/17-frequently-asked-questions/02-monitor-faq",
              "en/whaleal-platform/17-frequently-asked-questions/03-backup-faq",
              "en/whaleal-platform/17-frequently-asked-questions/04-service-faq",
              "en/whaleal-platform/17-frequently-asked-questions/05-agent-faq"
            ]
          },
          {
            "type": "category",
            "label": "Release Notes",
            "collapsed": true,
            "items": [
              "en/whaleal-platform/18-release-notes/01-whaleal-changelog"
            ]
          }
        ]
      },
      {
        "type": "category",
        "label": "Whaleal Data",
        "collapsed": true,
        "items": [
          "en/whaleal-data/index",
          {
            "type": "category",
            "label": "Installation Deployment",
            "collapsed": true,
            "items": [
              "en/whaleal-data/installation-deployment/installation-requirements",
              "en/whaleal-data/installation-deployment/jdk-Installation-deployment",
              "en/whaleal-data/installation-deployment/mysql-installation-deployment",
              "en/whaleal-data/installation-deployment/nginx-installation-deployment",
              "en/whaleal-data/installation-deployment/redis-installation-deployment",
              "en/whaleal-data/installation-deployment/zookeeper-installation-deployment",
              "en/whaleal-data/installation-deployment/whaleal-data-installation-deployment"
            ]
          },
          {
            "type": "category",
            "label": "Whaleal Data Manual",
            "collapsed": true,
            "items": [
              {
                "type": "category",
                "label": "Login Page",
                "collapsed": true,
                "items": [
                  "en/whaleal-data/user-manual/login-page/user-first-login",
                  "en/whaleal-data/user-manual/login-page/user-registration"
                ]
              },
              "en/whaleal-data/user-manual/homepage-display/homepage-display",
              {
                "type": "category",
                "label": "Configuration Management",
                "collapsed": true,
                "items": [
                  "en/whaleal-data/user-manual/configuration-management/data-source-management",
                  "en/whaleal-data/user-manual/configuration-management/destination-source-management",
                  "en/whaleal-data/user-manual/configuration-management/table-job-configuration",
                  "en/whaleal-data/user-manual/configuration-management/task-configuration"
                ]
              },
              {
                "type": "category",
                "label": "Task Management",
                "collapsed": true,
                "items": [
                  "en/whaleal-data/user-manual/task-management/task-scheduling",
                  "en/whaleal-data/user-manual/task-management/warm-task-monitoring",
                  "en/whaleal-data/user-manual/task-management/cold-task-monitoring",
                  "en/whaleal-data/user-manual/task-management/s3-task-monitoring"
                ]
              },
              {
                "type": "category",
                "label": "Archive Management",
                "collapsed": true,
                "items": [
                  "en/whaleal-data/user-manual/archive-management/cold-task-log-query",
                  "en/whaleal-data/user-manual/archive-management/file-inspection-management",
                  "en/whaleal-data/user-manual/archive-management/file-full-text-search"
                ]
              },
              {
                "type": "category",
                "label": "System Management",
                "collapsed": true,
                "items": [
                  "en/whaleal-data/user-manual/system-management/user-management",
                  "en/whaleal-data/user-manual/system-management/role-management",
                  "en/whaleal-data/user-manual/system-management/menu-management",
                  "en/whaleal-data/user-manual/system-management/system-settings",
                  "en/whaleal-data/user-manual/system-management/operation-log",
                  "en/whaleal-data/user-manual/system-management/error-log"
                ]
              },
              {
                "type": "category",
                "label": "Statistical Reports",
                "collapsed": true,
                "items": [
                  "en/whaleal-data/user-manual/statistical-reports/table-job-execution-statistics",
                  "en/whaleal-data/user-manual/statistical-reports/abnormal-job-execution-statistics",
                  "en/whaleal-data/user-manual/statistical-reports/system-access-statistics",
                  "en/whaleal-data/user-manual/statistical-reports/rollback-records-statistics",
                  "en/whaleal-data/user-manual/statistical-reports/job-details",
                  "en/whaleal-data/user-manual/statistical-reports/data-historical-flow"
                ]
              }
            ]
          },
          {
            "type": "category",
            "label": "Use Case",
            "collapsed": true,
            "items": [
              "en/whaleal-data/use-case/user-registration",
              "en/whaleal-data/use-case/user-login",
              "en/whaleal-data/use-case/add-data-source",
              "en/whaleal-data/use-case/add-destination-source",
              "en/whaleal-data/use-case/add-warm-data-full-load-job",
              "en/whaleal-data/use-case/add-cold-data-full-load-job",
              "en/whaleal-data/use-case/add-s3-full-load-job",
              "en/whaleal-data/use-case/add-warm-data-incremental-job",
              "en/whaleal-data/use-case/add-cold-data-incremental-job",
              "en/whaleal-data/use-case/add-s3-incremental-job",
              "en/whaleal-data/use-case/create-single-task",
              "en/whaleal-data/use-case/create-manual-task",
              "en/whaleal-data/use-case/create-loop-task",
              "en/whaleal-data/use-case/task-execution-monitoring",
              "en/whaleal-data/use-case/retry-abnormal-task",
              "en/whaleal-data/use-case/abnormal-task-feedback",
              "en/whaleal-data/use-case/system-delete-source-data",
              "en/whaleal-data/use-case/manually-delete-source-data",
              "en/whaleal-data/use-case/cold-data-write-back",
              "en/whaleal-data/use-case/cold-data-full-text-search",
              "en/whaleal-data/use-case/smtp-config",
              "en/whaleal-data/use-case/warm-job-demo",
              "en/whaleal-data/use-case/cold-work-demo",
              "en/whaleal-data/use-case/s3-job-demo"
            ]
          }
        ]
      },
      {
        "type": "category",
        "label": "Document Data Transfer",
        "collapsed": true,
        "items": [
          "en/document-data-transfer/index",
          {
            "type": "category",
            "label": "Overview",
            "collapsed": true,
            "items": [
              "en/document-data-transfer/introduction/architecture",
              "en/document-data-transfer/introduction/customer-case"
            ]
          },
          {
            "type": "category",
            "label": "Install",
            "collapsed": true,
            "items": [
              "en/document-data-transfer/install/requirement",
              "en/document-data-transfer/install/installation",
              "en/document-data-transfer/install/quick-start",
              "en/document-data-transfer/install/configuring"
            ]
          },
          {
            "type": "category",
            "label": "Use Case",
            "collapsed": true,
            "items": [
              "en/document-data-transfer/use-case/functional-test",
              "en/document-data-transfer/use-case/full-test",
              "en/document-data-transfer/use-case/real-time-test",
              "en/document-data-transfer/use-case/mongodb-version"
            ]
          }
        ]
      },
      {
        "type": "category",
        "label": "Additional Docs",
        "collapsed": true,
        "items": [
          "en/whaleal-platform/15-administrator-whaleal/03-upgrade-version"
        ]
      }
    ]
  }
],
};

export default sidebars;
