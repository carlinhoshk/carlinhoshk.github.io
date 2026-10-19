// Busca os repositórios públicos na API do GitHub e salva em src/data/repos.json.
// Roda antes de cada build. Se a API falhar (rate limit, sem rede), mantém o
// último snapshot salvo para o build não quebrar.
import { readFile, writeFile } from 'node:fs/promises';
import { GITHUB_USER, REPOS_EXCLUDED } from '../src/consts.ts';

const OUT = new URL('../src/data/repos.json', import.meta.url);

async function fetchAll() {
	const headers = { Accept: 'application/vnd.github+json', 'User-Agent': GITHUB_USER };
	// No GitHub Actions o GITHUB_TOKEN sobe o limite de 60 para 1000 req/h.
	if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

	const repos = [];
	for (let page = 1; ; page++) {
		const url = `https://api.github.com/users/${GITHUB_USER}/repos?type=owner&sort=pushed&per_page=100&page=${page}`;
		const res = await fetch(url, { headers });
		if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
		const batch = await res.json();
		repos.push(...batch);
		if (batch.length < 100) return repos;
	}
}

try {
	const repos = (await fetchAll())
		.filter((r) => !r.fork && !r.archived && !r.private && !REPOS_EXCLUDED.includes(r.name))
		.map((r) => ({
			name: r.name,
			description: r.description,
			url: r.html_url,
			homepage: r.homepage || null,
			language: r.language,
			topics: r.topics ?? [],
			stars: r.stargazers_count,
			forks: r.forks_count,
			pushedAt: r.pushed_at,
		}));
	await writeFile(OUT, JSON.stringify(repos, null, '\t') + '\n');
	console.log(`[repos] ${repos.length} repositórios salvos em src/data/repos.json`);
} catch (err) {
	const cached = await readFile(OUT, 'utf8').catch(() => null);
	if (!cached) {
		await writeFile(OUT, '[]\n');
		console.warn(`[repos] falha na API (${err.message}) e sem snapshot; seção de projetos ficará vazia`);
	} else {
		console.warn(`[repos] falha na API (${err.message}); usando o snapshot salvo`);
	}
}
