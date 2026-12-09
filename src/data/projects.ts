/**
 * 项目页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/projectsConfig.ts 控制。
 *
 * 数据来源：https://github.com/Yuyuano（2026-12 整理，均为主页公开仓库）
 */
import type { ProjectItem } from "@/types/projectsConfig";

export const projectsData: ProjectItem[] = [
	{
		key: "shared-dir-widget",
		title: "共享目录挂件",
		summary:
			"Windows 桌面常驻挂件：监控 UNC 共享目录，近乎实时提醒文件的新增 / 修改 / 删除 / 移动。",
		category: "desktop",
		phase: "building",
		technologies: ["Rust", "Tauri v2", "React"],
		icon: "material-symbols:folder-open-rounded",
		featured: true,
		repository: "https://github.com/Yuyuano/shared-dir-widget",
		year: "2026",
	},
	{
		key: "media-converter",
		title: "MediaConverter",
		summary:
			"Windows 环境的一体化媒体转换工具，基于 FFmpeg，支持视频 / 图片 / 音频格式互转，开箱即用。",
		category: "desktop",
		phase: "shipped",
		technologies: ["Python", "FFmpeg"],
		icon: "material-symbols:video-file-rounded",
		featured: true,
		repository: "https://github.com/Yuyuano/MediaConverter",
		year: "2026",
	},
	{
		key: "lan-scanner",
		title: "局域网设备扫描器",
		summary:
			"中英双语的局域网设备扫描器：Textual TUI + CLI，支持设备与厂商识别、端口扫描、多网段、CSV / JSON / HTML / Markdown 导出。",
		category: "tool",
		phase: "shipped",
		technologies: ["Python", "Textual"],
		icon: "material-symbols:lan-rounded",
		repository: "https://github.com/Yuyuano/lan-scanner",
		year: "2026",
	},
	{
		key: "english-dictation",
		title: "英语听写",
		summary: "自用的英语听写小工具，用 AI 辅助生成与核对听写内容。",
		category: "tool",
		phase: "shipped",
		technologies: ["Python"],
		icon: "material-symbols:translate-rounded",
		repository: "https://github.com/Yuyuano/English-Dictation",
		year: "2026",
	},
	{
		key: "sealdice-ext-timer",
		title: "海豹跑团定时器",
		summary:
			"SealDice 扩展插件：定时跑团，并可在跑团开始前一段时间 @ 成员提醒。",
		category: "plugin",
		phase: "shipped",
		technologies: ["TypeScript", "SealDice"],
		icon: "material-symbols:timer-rounded",
		repository: "https://github.com/Yuyuano/sealdice-ext-timer",
		year: "2026",
	},
	{
		key: "dsh-auto-review-context",
		title: "DSH 自动审查上下文",
		summary:
			"DeepSeek Harness bundle：让 Auto review 能看到用户的 ask_user_question 回答，避免已获授权的操作被误判为缺少授权。",
		category: "plugin",
		phase: "shipped",
		technologies: ["JavaScript", "DeepSeek Harness"],
		icon: "material-symbols:reviews-rounded",
		repository: "https://github.com/Yuyuano/dsh-auto-review-ask-user-context",
		year: "2026",
	},
	{
		key: "awesome-dsh-plugin",
		title: "DSH 插件精选列表",
		summary: "DeepSeek Harness 插件精选列表（fork 维护）。",
		category: "plugin",
		phase: "building",
		technologies: ["Markdown", "DeepSeek Harness"],
		icon: "material-symbols:bookmarks-rounded",
		repository: "https://github.com/Yuyuano/awesome-dsh-plugin",
		year: "2026",
	},
	{
		key: "yuyuano-blog",
		title: "遇缘的博客",
		summary:
			"用 Astro + Shirone 主题搭建的博客，收录技术笔记、踩坑记录与日常随笔。",
		category: "web",
		phase: "shipped",
		technologies: ["Astro", "Svelte", "TypeScript"],
		icon: "material-symbols:public-rounded",
		website: "https://mikufans.yuzhiyuan.xyz/",
		repository: "https://github.com/Yuyuano/yuyuano.github.io",
		year: "2026",
	},
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}

// ─────────────────────────────────────────────────────────────────────────────
// 上游 Shirone 示例项目数据（启用博主真实项目后，按「只注释不删除」原则保留）
// 想恢复示例数据：把下面整段取消注释，并把 projectsConfig.categories 换回
// theme / android 两个分类即可。
// ─────────────────────────────────────────────────────────────────────────────
// export const demoProjectsData: ProjectItem[] = [
// 	{
// 		key: "shirone",
// 		title: "Shirone",
// 		summary:
// 			"An Astro blog theme shaped around an M3E component system, expressive content, and resilient client navigation.",
// 		category: "theme",
// 		phase: "building",
// 		technologies: ["Astro", "Svelte", "TypeScript", "Tailwind CSS"],
// 		icon: "material-symbols:deployed-code-outline-rounded",
// 		cover: "/assets/projects/shirone.webp",
// 		coverAlt: "Shirone theme homepage preview",
// 		featured: true,
// 		repository: "https://github.com/LyraVoid/Shirone",
// 		year: "2026",
// 	},
// 	{
// 		key: "folkpatch",
// 		title: "FolkPatch",
// 		summary: "A kernel-level root solution for Android, built on APatch.",
// 		category: "android",
// 		phase: "building",
// 		technologies: ["Kotlin", "APatch", "Android"],
// 		icon: "material-symbols:terminal-rounded",
// 		repository: "https://github.com/LyraVoid/FolkPatch",
// 	},
// 	{
// 		key: "kernelpatch",
// 		title: "KernelPatch",
// 		summary:
// 			"A kernel patch framework that powers APatch-style root on Android by loading code into the running kernel.",
// 		category: "android",
// 		phase: "shipped",
// 		technologies: ["C", "Linux Kernel", "Android"],
// 		icon: "material-symbols:extension-outline-rounded",
// 		repository: "https://github.com/lyravoid/KernelPatch",
// 	},
// ];
