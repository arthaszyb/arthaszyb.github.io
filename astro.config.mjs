import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { sitemapSerializer } from './src/lib/sitemap-lastmod.mjs';

export default defineConfig({
  site: 'https://arthaszyb.github.io',
  // Tags merged in Dec 2026: old tag pages forward to the tag that replaced them.
  redirects: {
    '/tags/历史': '/tags/时评/',
    '/tags/多智能体': '/tags/ai-agent/',
    '/tags/技术趋势': '/tags/ai/',
    '/tags/机器学习': '/tags/machine-learning/',
    '/tags/笔记': '/tags/',
    '/tags/经济政策': '/tags/时评/',
    '/tags/经验': '/tags/',
    '/tags/AI Agent': '/tags/ai-agent/',
    '/tags/AI for Enterprise': '/tags/ai/',
    '/tags/AI赋能': '/tags/ai/',
    '/tags/AI': '/tags/ai/',
    '/tags/Agent': '/tags/ai-agent/',
    '/tags/LLM': '/tags/llm/',
    '/tags/agent': '/tags/ai-agent/',
    '/tags/agi': '/tags/ai/',
    '/tags/aigc': '/tags/ai/',
    '/tags/cuda': '/tags/gpu/',
    '/tags/cursor': '/tags/ai-agent/',
    '/tags/debug': '/tags/',
    '/tags/deep-learning': '/tags/machine-learning/',
    '/tags/dhcp': '/tags/linux-admin/',
    '/tags/etcd': '/tags/分布式/',
    '/tags/grafana': '/tags/监控告警/',
    '/tags/haproxy': '/tags/负载均衡/',
    '/tags/influxdb': '/tags/监控告警/',
    '/tags/life': '/tags/',
    '/tags/mcp': '/tags/ai-agent/',
    '/tags/nagios': '/tags/监控告警/',
    '/tags/nmap': '/tags/网络排查/',
    '/tags/oracle': '/tags/sql/',
    '/tags/pyenv': '/tags/python/',
    '/tags/rpm': '/tags/linux-admin/',
    '/tags/sql-join': '/tags/sql/',
    '/tags/venv': '/tags/python/',
    '/tags/war': '/tags/时评/',
    '/tags/zookeeper': '/tags/分布式/',
  },
  integrations: [sitemap({ serialize: sitemapSerializer() })],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
