import type {
	StorefrontThemeConfig,
	StorefrontThemePreset
} from '#lib/types/storefront';

interface ThemePalette {
	accent: string;
	hover: string;
	soft: string;
	border: string;
	foreground: string;
}

const PRESET_PALETTES: Record<StorefrontThemePreset, ThemePalette> = {
	teal: {
		accent: '#0f766e',
		hover: '#115e59',
		soft: '#f0fdfa',
		border: '#99f6e4',
		foreground: '#ffffff'
	},
	emerald: {
		accent: '#047857',
		hover: '#065f46',
		soft: '#ecfdf5',
		border: '#a7f3d0',
		foreground: '#ffffff'
	},
	indigo: {
		accent: '#4338ca',
		hover: '#3730a3',
		soft: '#eef2ff',
		border: '#c7d2fe',
		foreground: '#ffffff'
	},
	amber: {
		accent: '#b45309',
		hover: '#92400e',
		soft: '#fffbeb',
		border: '#fde68a',
		foreground: '#ffffff'
	},
	slate: {
		accent: '#334155',
		hover: '#1e293b',
		soft: '#f8fafc',
		border: '#cbd5e1',
		foreground: '#ffffff'
	}
};

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

export function isValidHexColor(value: string | undefined): value is string {
	return typeof value === 'string' && HEX_COLOR_RE.test(value.trim());
}

export function resolveStorefrontPalette(
	theme?: StorefrontThemeConfig
): ThemePalette {
	const presetKey =
		theme?.preset && theme.preset in PRESET_PALETTES ? theme.preset : 'teal';
	const base = PRESET_PALETTES[presetKey];

	if (isValidHexColor(theme?.accentHex)) {
		const hex = theme.accentHex.trim().toLowerCase();
		return {
			accent: hex,
			hover: hex,
			soft: base.soft,
			border: base.border,
			foreground: '#ffffff'
		};
	}

	return base;
}

export function resolveStorefrontThemeStyle(
	theme?: StorefrontThemeConfig
): string {
	const palette = resolveStorefrontPalette(theme);
	return [
		`--storefront-accent: ${palette.accent}`,
		`--storefront-accent-hover: ${palette.hover}`,
		`--storefront-accent-soft: ${palette.soft}`,
		`--storefront-accent-border: ${palette.border}`,
		`--storefront-accent-foreground: ${palette.foreground}`
	].join('; ');
}

const SAFE_NAV_HREF_RE =
	/^(#[a-zA-Z0-9_-]+|\/pharmacy\/[a-z0-9-]+(?:\/[a-zA-Z0-9/_-]*)?)$/;

export function isSafeImageUrl(
	value: string | null | undefined
): value is string {
	if (typeof value !== 'string' || value.trim().length === 0) {
		return false;
	}
	try {
		const parsed = new URL(value.trim());
		return parsed.protocol === 'https:' || parsed.protocol === 'http:';
	} catch {
		return false;
	}
}

export function isSafeStorefrontHref(href: string): boolean {
	return SAFE_NAV_HREF_RE.test(href.trim());
}

export function getPharmacyMonogram(name: string): string {
	const words = name
		.trim()
		.split(/\s+/)
		.filter((word) => word.length > 0);
	if (words.length === 0) {
		return 'RX';
	}
	if (words.length === 1) {
		return words[0].slice(0, 2).toUpperCase();
	}
	return `${words[0][0]}${words[1][0]}`.toUpperCase();
}
