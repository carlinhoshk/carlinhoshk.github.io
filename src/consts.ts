// Dados gerais do site. Este arquivo também é lido pelo scripts/fetch-repos.mjs,
// então mantenha só TypeScript "apagável" aqui (sem enums nem imports).

export const SITE = {
	title: 'Carlos Oliveira',
	description:
		'Portfólio e blog de Carlos Oliveira, desenvolvedor de software focado em backend, sistemas e Linux.',
	url: 'https://carlinhoshk.github.io',
	lang: 'pt-BR',
};

export const AUTHOR = {
	name: 'Carlos Oliveira',
	fullName: 'Carlos André Mendes de Oliveira',
	role: 'Desenvolvedor de Software',
	location: 'São Paulo, SP',
	email: 'carlosmdohk@gmail.com',
	cv: '/curriculo.pdf',
};

export const SOCIAL = {
	github: 'https://github.com/carlinhoshk',
	linkedin: 'https://www.linkedin.com/in/carlinhoshk/',
};

export const GITHUB_USER = 'carlinhoshk';

// Repositórios que não aparecem na seção de projetos (além de forks e arquivados).
export const REPOS_EXCLUDED = ['carlinhoshk', 'carlinhoshk.github.io', 'cblog'];

// Quantos projetos aparecem na home; o resto fica em /projetos/.
export const HOME_PROJECTS = 6;
