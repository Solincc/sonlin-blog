export const SITE_TITLE = 'Solin';
export const SITE_DESCRIPTION =
	'资深客户端架构师 & AI 工程化实践者 — 专注音视频实时互动、Feed 播放底座、出海语聊与商业化交易系统。';
export const SITE_DESCRIPTION_EN =
	'Senior Mobile Architect & AI Engineering Practitioner — Focused on live streaming, Feed playback engines, MENA voice chat apps, and e-commerce payment systems.';

export const GITHUB_URL = 'https://github.com/Solincc';

export interface ProjectItem {
	slug: string;
	name: string;
	repoUrl: string;
	tags: string[];
	summary: {
		zh: string;
		en: string;
	};
	highlights: {
		zh: string[];
		en: string[];
	};
}

export const PROJECTS: ProjectItem[] = [
	{
		slug: 'flutter-coding-kit',
		name: 'flutter-coding-kit',
		repoUrl: 'https://github.com/Solincc/flutter-coding-kit',
		tags: ['AI Engineering', 'Flutter', 'Skill'],
		summary: {
			zh: '写前预防：跨 Agent（Antigravity / Codex / Claude Code）的 Flutter 安全编码规范与 10 大核心域工程红线。',
			en: 'Prevention before coding: Cross-agent Flutter safe-coding skill enforcing 10 core engineering guardrails (payments, concurrency, lifecycle, and session isolation).',
		},
		highlights: {
			zh: [
				'覆盖定点数分（int cents）支付防重、异步代次隔离、切号会话清理等核心场景',
				'零侵入业务仓库，支持按需加载与本地私有规则覆盖',
			],
			en: [
				'Covers integer-cents payment safety, epoch-based async isolation, and account switch cleanup',
				'Zero-intrusion installation with on-demand context loading',
			],
		},
	},
	{
		slug: 'flutter-review-kit',
		name: 'flutter-review-kit',
		repoUrl: 'https://github.com/Solincc/flutter-review-kit',
		tags: ['Static Analysis', 'AI Review', 'CLI'],
		summary: {
			zh: '提交前守门：1 秒本地脚本扫描 19 类硬伤 + AI 深度逻辑复核（并发竞态、音视频释放、支付状态机）。',
			en: 'Pre-commit gatekeeper: 1-second deterministic script catching 19 critical defects + AI deep logic audit for race conditions and state machines.',
		},
		highlights: {
			zh: [
				'零第三方 npm 依赖，秒级拦截硬编码凭证、mounted 遗漏、内存泄漏等硬伤',
				'与 flutter-coding-kit 形成「写前预防 + 提交前拦截」工程闭环',
			],
			en: [
				'Zero third-party npm dependencies; catches credential leaks, missing mounted checks, and leaks in 1s',
				'Forms a complete "prevent + gatekeep" loop alongside flutter-coding-kit',
			],
		},
	},
	{
		slug: 'ios-coding-kit',
		name: 'ios-coding-kit',
		repoUrl: 'https://github.com/Solincc/ios-coding-kit',
		tags: ['iOS', 'SwiftUI', 'Skill'],
		summary: {
			zh: '跨 Agent 的原生 iOS / SwiftUI 编码规范 Skill，按需加载，覆盖 Swift 6 并发与状态机，不污染跨平台项目上下文。',
			en: 'Cross-agent native iOS / SwiftUI coding skill covering Swift 6 concurrency and state machines, loaded on demand without polluting Flutter/Web context.',
		},
		highlights: {
			zh: [
				'覆盖 Swift 6.0+、@Observable、ScreenState 状态机与 [weak self] 内存安全',
				'独立拆库按需触发，与 Flutter / 通用规则完全正交隔离',
			],
			en: [
				'Covers Swift 6.0+, @Observable, ScreenState machines, and [weak self] memory safety',
				'Isolated in its own repo for on-demand loading without diluting Flutter rules',
			],
		},
	},
];
