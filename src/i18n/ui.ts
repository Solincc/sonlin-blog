export type Lang = 'zh' | 'en';

export const ui = {
	zh: {
		nav: {
			home: '首页',
			blog: '文章',
			projects: '项目',
			about: '关于',
		},
		home: {
			role: '资深客户端架构师 & AI 工程化实践者',
			headline: '构建高可靠音视频底座、出海社交与商业化交易系统',
			intro:
				'长期深耕直播、中东语聊房、Feed 流播放引擎及商城支付体系；同时开源跨 Agent 代码规范与提交前静态拦截工具链，把实战踩坑沉淀为可验证的工程资产。',
			ctaPosts: '阅读技术文章',
			ctaProjects: '查看开源项目',
			domainsTitle: '核心技术领域',
			domains: [
				{ title: 'Feed 播放底座', desc: '单轨状态机、三级预加载、无缝交接与音频仲裁' },
				{ title: '直播与高并发互动', desc: '多图层解耦、弹幕/礼物动效调度与帧率治理' },
				{ title: '中东出海语聊', desc: '麦位信令同步、弱网抗抖动与 RTL 布局适配' },
				{ title: '商城与支付体系', desc: '定点数精度、幂等状态机与多渠道支付防腐层' },
			],
			featuredProjects: '开源代表作',
			latestPosts: '最新文章',
			viewAll: '查看全部 →',
			emptyPosts: '文章正在整理中，敬请期待。',
		},
		blog: {
			title: '技术文章',
			subtitle: '聚焦真实生产环境中的架构权衡、状态机设计与性能治理复盘。',
			updatedOn: '更新于',
			backToList: '← 返回文章列表',
			otherLangNotice: 'English version available',
		},
		projects: {
			title: '开源项目与工程体系',
			subtitle: '「写前预防 + 提交前拦截」的 AI 工程化工具链，以及核心业务架构实践。',
			viewRepo: 'GitHub 仓库 →',
		},
		about: {
			title: '关于我',
			subtitle: 'Solin · 资深移动客户端架构师',
			lead: '专注于复杂客户端架构演进、音视频实时互动体验以及高严谨度商业化交易链路。',
			sections: [
				{
					heading: '我在做什么',
					items: [
						'音视频与流媒体：从零设计多介质（VOD / 直播预览 / 图文）混排 Feed 播放底座，解决前滑秒开、回滑无感恢复与并发音频安全问题。',
						'实时互动与出海业务：主导直播间与中东语聊 App 核心链路建设，覆盖麦位状态机、弱网恢复及 RTL 国际化体系。',
						'商业化与支付安全：设计客户端支付防腐层，通过定点数分（int cents）、幂等核单与未知态查单机制保障资金链路零事故。',
						'AI-Native 研发效能：开源 flutter-coding-kit 与 flutter-review-kit，让 AI 编程从根源遵守工程红线。',
					],
				},
				{
					heading: '联系与交流',
					items: [
						'GitHub：github.com/Solincc',
						'欢迎在开源仓库提 Issue 或通过 GitHub 主页联系交流技术架构与工程实践。',
					],
				},
			],
		},
		themeToggle: '切换明暗主题',
		langSwitch: 'EN',
	},
	en: {
		nav: {
			home: 'Home',
			blog: 'Posts',
			projects: 'Projects',
			about: 'About',
		},
		home: {
			role: 'Senior Mobile Architect & AI Engineering Practitioner',
			headline: 'Building resilient media engines, live social apps & payment systems',
			intro:
				'Experienced in live streaming, MENA voice chat apps, universal feed playback engines, and e-commerce payment architectures. Author of open-source cross-agent coding guardrails and pre-commit review kits.',
			ctaPosts: 'Read Articles',
			ctaProjects: 'Explore Projects',
			domainsTitle: 'Core Expertise',
			domains: [
				{ title: 'Feed Playback Engine', desc: 'Unified slot state machine, 3-tier preload & audio arbitration' },
				{ title: 'Live Streaming', desc: 'Layer decoupling, high-concurrency danmaku & gift performance' },
				{ title: 'MENA Voice Chat', desc: 'Seat state sync, weak-network resilience & RTL localization' },
				{ title: 'Commerce & Payments', desc: 'Integer-cents precision, idempotency & anti-corruption layers' },
			],
			featuredProjects: 'Open Source',
			latestPosts: 'Latest Articles',
			viewAll: 'View all →',
			emptyPosts: 'Articles are coming soon.',
		},
		blog: {
			title: 'Technical Articles',
			subtitle: 'Architectural trade-offs, state machine designs, and production post-mortems.',
			updatedOn: 'Updated on',
			backToList: '← Back to all posts',
			otherLangNotice: '中文版本已发布',
		},
		projects: {
			title: 'Open Source & Engineering',
			subtitle: 'A "prevent-before-coding + gatekeep-before-commit" AI engineering toolchain.',
			viewRepo: 'View on GitHub →',
		},
		about: {
			title: 'About Me',
			subtitle: 'Solin · Senior Mobile & Client Architect',
			lead: 'Focused on scalable mobile architectures, real-time audio/video experiences, and mission-critical commerce pipelines.',
			sections: [
				{
					heading: 'What I Build',
					items: [
						'Media & Playback: Architected a unified multi-media Feed playback engine (VOD / Live preview / ImageText) with instant swipe-in and epoch-safe resource lifecycle.',
						'Real-Time Social: Led live streaming and MENA voice chat architectures covering seat state machines, weak-network recovery, and full RTL support.',
						'Commerce & Payments: Built payment anti-corruption layers using integer cents, server-side verification, and resilient unknown-state polling.',
						'AI Engineering: Created flutter-coding-kit and flutter-review-kit to enforce deterministic safety guardrails for AI coding agents.',
					],
				},
				{
					heading: 'Connect',
					items: [
						'GitHub: github.com/Solincc',
						'Feel free to open issues or reach out via GitHub to discuss mobile architecture and AI engineering.',
					],
				},
			],
		},
		themeToggle: 'Toggle color theme',
		langSwitch: '中文',
	},
} as const;

export function getLangFromUrl(url: URL): Lang {
	const [, first] = url.pathname.split('/');
	if (first === 'en') return 'en';
	return 'zh';
}

export function getLocalizedPath(path: string, targetLang: Lang): string {
	const cleanPath = path.replace(/^\/en(?=\/|$)/, '') || '/';
	if (targetLang === 'en') {
		return cleanPath === '/' ? '/en/' : `/en${cleanPath}`;
	}
	return cleanPath;
}
