import data from '../data/repos.json';

// Gerado por scripts/fetch-repos.mjs a cada build.
export type Repo = {
	name: string;
	description: string | null;
	url: string;
	homepage: string | null;
	language: string | null;
	topics: string[];
	stars: number;
	forks: number;
	pushedAt: string;
};

// A API devolve a mesma linguagem com grafias diferentes ("Vim Script" / "Vim script").
const canonical = new Map<string, string>();
function normalizeLanguage(lang: string | null): string | null {
	if (!lang) return null;
	const key = lang.toLowerCase();
	if (!canonical.has(key)) canonical.set(key, lang);
	return canonical.get(key)!;
}

/** Mais recentes primeiro. */
export const repos: Repo[] = (data as Repo[])
	.map((r) => ({ ...r, language: normalizeLanguage(r.language) }))
	.sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));

/** Linguagens com quantidade de repositórios, mais usadas primeiro. */
export function languages(list: Repo[]): { name: string; count: number }[] {
	const counts = new Map<string, number>();
	for (const r of list) if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
	return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
}

// Cores do GitHub Linguist para as linguagens mais comuns.
const LANG_COLORS: Record<string, string> = {
	C: '#555555',
	'C#': '#178600',
	'C++': '#f34b7d',
	COBOL: '#4a7fb5',
	CSS: '#663399',
	Dockerfile: '#384d54',
	Go: '#00ADD8',
	HTML: '#e34c26',
	Java: '#b07219',
	JavaScript: '#f1e05a',
	JCL: '#d90e09',
	'Jupyter Notebook': '#DA5B0B',
	Kotlin: '#A97BFF',
	Lua: '#000080',
	Nix: '#7e7eff',
	PHP: '#4F5D95',
	Python: '#3572A5',
	Ruby: '#701516',
	Rust: '#dea584',
	Shell: '#89e051',
	TypeScript: '#3178c6',
	'Vim Script': '#199f4b',
};

export function langColor(lang: string | null): string | undefined {
	return lang ? LANG_COLORS[lang] : undefined;
}

const monthFmt = new Intl.DateTimeFormat('pt-BR', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export function formatMonth(iso: string): string {
	return monthFmt.format(new Date(iso)).replace(/\./g, '').replace(' de ', ' ');
}
