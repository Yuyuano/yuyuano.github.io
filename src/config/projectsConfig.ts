import type { ProjectsConfig } from "@/types/projectsConfig";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 项目页行为与展示配置。
 *
 * 遵循「配置管行为，数据管内容」原则：
 * - enable：页面总开关；false 时导航入口同步隐藏，访问 /projects/ 跳转 404；
 * - categories：筛选分类清单（数组顺序即页面顶部 Chips 顺序）；
 * - disabledKeys：可选被禁用的项目 key 列表（例如 ["folkpatch"]）；
 *
 * 注：项目的具体内容数据（标题、描述、技术栈、链接、封面等）请在 `src/data/projects.ts` 中维护。
 */
export const projectsConfig: ProjectsConfig = withUserConfig("projects", {
	// 已启用：数据来自 https://github.com/Yuyuano 的公开仓库（见 src/data/projects.ts）
	enable: true,
	// ── 迁移时的停用状态（按「只注释不删除」原则保留）──
	// // 迁移时停用：Shirone 示例数据（原 projects.ts 也是模板数据，没有真实项目）。
	// // 需要启用时把下面这行改回 enable: true 即可，导航入口会自动恢复。
	// enable: false, // 原值 enable: true
	title: "$t:projects",
	description: "$t:projectsBanner",
	// ── 上游示例分类（原先只服务于示例项目，按「只注释不删除」原则保留）──
	// categories: [
	// 	{
	// 		key: "theme",
	// 		label: "Theme",
	// 		icon: "material-symbols:palette-outline-rounded",
	// 	},
	// 	{
	// 		key: "android",
	// 		label: "Android",
	// 		icon: "material-symbols:android-rounded",
	// 	},
	// ],
	categories: [
		{
			key: "desktop",
			label: "桌面工具",
			icon: "material-symbols:desktop-windows-rounded",
		},
		{
			key: "tool",
			label: "实用工具",
			icon: "material-symbols:build-outline-rounded",
		},
		{
			key: "plugin",
			label: "插件 / 扩展",
			icon: "material-symbols:extension-outline-rounded",
		},
		{
			key: "web",
			label: "网站",
			icon: "material-symbols:public-rounded",
		},
	],
	// disabledKeys: [],
});
