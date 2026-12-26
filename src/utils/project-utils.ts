import I18nKey from "@i18n/i18nKey.ts";
import { i18n } from "@i18n/translation.ts";

export type ProjectStatusKey = "active" | "paused" | "finished";

export interface ProjectStatusMeta {
	label: string;
	icon: string;
	className: string;
	coverClassName: string;
}

// 项目状态：标准 key → i18n 文案 + 主题色感知的配色 class + 图标
const PROJECT_STATUS_META: Record<
	ProjectStatusKey,
	{ key: I18nKey; icon: string; className: string; coverClassName: string }
> = {
	active: {
		key: I18nKey.projectStatusActive,
		icon: "material-symbols:rocket-launch",
		className: "bg-green-500/15 text-green-600 dark:text-green-400",
		coverClassName: "bg-green-600/90 text-white dark:bg-green-700/90",
	},
	paused: {
		key: I18nKey.projectStatusPaused,
		icon: "material-symbols:pause-circle-rounded",
		className: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
		coverClassName: "bg-amber-500/90 text-white dark:bg-amber-600/90",
	},
	finished: {
		key: I18nKey.projectStatusFinished,
		icon: "material-symbols:check-circle-rounded",
		className:
			"bg-neutral-200/80 text-neutral-600 dark:bg-neutral-700/60 dark:text-neutral-300",
		coverClassName: "bg-neutral-500/85 text-white dark:bg-neutral-600/85",
	},
};

export const PROJECT_STATUS_KEYS: ProjectStatusKey[] = [
	"active",
	"paused",
	"finished",
];

const NEUTRAL_CLASS =
	"bg-neutral-200/80 text-neutral-600 dark:bg-neutral-700/60 dark:text-neutral-300";
const NEUTRAL_COVER_CLASS =
	"bg-neutral-500/85 text-white dark:bg-neutral-600/85";

/**
 * 解析项目状态：已内置的状态返回本地化文案、配色与图标，
 * 其他字符串原样显示并使用中性灰，保证配置层的自由字符串兼容。
 */
export function getProjectStatusMeta(status: string): ProjectStatusMeta {
	if (!status) {
		return {
			label: "",
			icon: "",
			className: NEUTRAL_CLASS,
			coverClassName: NEUTRAL_COVER_CLASS,
		};
	}

	const meta = PROJECT_STATUS_META[status as ProjectStatusKey];
	if (!meta) {
		return {
			label: status,
			icon: "",
			className: NEUTRAL_CLASS,
			coverClassName: NEUTRAL_COVER_CLASS,
		};
	}

	return {
		label: i18n(meta.key),
		icon: meta.icon,
		className: meta.className,
		coverClassName: meta.coverClassName,
	};
}
