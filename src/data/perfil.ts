// Conteúdo das seções da home. Edite aqui para atualizar o portfólio.

export const sobre = [
	'Sou desenvolvedor com foco em sistemas, baixo nível e engenharia de software — aquela que começa entendendo como as coisas funcionam por baixo.',
	'Meu interesse por tecnologia sempre esteve menos em frameworks da moda e mais em fundamentos: sistemas operacionais, kernel Linux, containers, concorrência, arquitetura e o impacto real das decisões técnicas no longo prazo. Gosto de enxergar código como estrutura.',
	'Tenho experiência com desenvolvimento backend e programação orientada a objetos, e venho explorando a fundo o ecossistema Linux, do uso diário à contribuição com o Omarchy no Arch Linux. Também tenho background em visão computacional e machine learning, área onde atuei antes de me aprofundar na revolução das LLMs.',
];

export const fatos = [
	{ icon: 'map-pin', label: 'Base', value: 'São Paulo, SP' },
	{ icon: 'graduation-cap', label: 'Formação', value: 'ADS · Anhanguera (2024–2027)' },
	{ icon: 'terminal', label: 'Foco', value: 'Backend, sistemas e Linux' },
	{ icon: 'globe', label: 'Idiomas', value: 'Português e inglês (conversação)' },
] as const;

export const skills = [
	{
		icon: 'code',
		title: 'Linguagens',
		items: ['Java', 'Python', 'Go', 'C', 'C++', 'Shell Script'],
	},
	{
		icon: 'layers',
		title: 'Frameworks e bibliotecas',
		items: ['Spring Boot', 'Spring Cloud', 'FastAPI', 'Flask', 'OpenCV', 'YOLO (v8/v11)', 'TensorFlow', 'PyTorch', 'Pandas', 'NumPy'],
	},
	{
		icon: 'server',
		title: 'Sistemas e DevOps',
		items: ['Linux (Arch, NixOS, Omarchy)', 'Docker', 'QEMU', 'systemd', 'Compilação de kernel', 'Git', 'GitHub Actions', 'CI/CD'],
	},
	{
		icon: 'cpu',
		title: 'Conceitos',
		items: ['Arquitetura de software', 'Design orientado a objetos', 'Programação funcional', 'Programação de sistemas', 'Computação em nuvem'],
	},
] as const;

export const certificacoes = [
	{ title: 'Oracle Cloud Data Management 2023 Certified Foundations Associate', issuer: 'Oracle', year: '2023' },
	{ title: 'Microsoft Certified: Azure AI Fundamentals (AI-900)', issuer: 'Microsoft', year: null },
];

type Item = {
	title: string;
	org: string;
	period: string;
	text: string;
	links?: { label: string; href: string }[];
};

export const formacao: Item[] = [
	{
		title: 'Análise e Desenvolvimento de Sistemas',
		org: 'Pitágoras Anhanguera · Jundiaí, SP',
		period: 'jan 2024 – dez 2027',
		text: 'Sistemas distribuídos, redes, computação em nuvem, segurança e auditoria de sistemas, arquitetura de computadores e modelagem de dados.',
	},
	{
		title: 'Introdução à Programação Python',
		org: 'SENAI São Paulo · Campo Limpo Paulista, SP',
		period: 'jan – abr 2023',
		text: 'Lógica de programação, PEP 8, estruturas de controle, funções lambda, ambientes virtuais (Anaconda, venv) e depuração.',
	},
	{
		title: 'Introdução ao Desenvolvimento Java',
		org: 'SENAC Lapa Tito · São Paulo, SP',
		period: 'abr – jul 2022',
		text: 'Programação orientada a objetos com Java 17–21, IntelliJ e Eclipse, compilação, depuração e boas práticas de design.',
	},
];

export const openSource: Item[] = [
	{
		title: 'Points of Interest',
		org: 'backend-br/desafios · PR aceito',
		period: 'ago 2025',
		text: 'Solução do desafio de serviço de GPS em Java 17 e Spring Boot, calculando pontos de interesse por distância euclidiana.',
		links: [
			{ label: 'PR', href: 'https://github.com/backend-br/desafios/pull/127' },
			{ label: 'Código', href: 'https://github.com/carlinhoshk/points-of-interest' },
		],
	},
	{
		title: 'Omarchy',
		org: 'basecamp/omarchy · issue e PR',
		period: 'ago 2025',
		text: 'Proposta de um menu para instalar ferramentas de pentest (BlackArch, Nmap, Metasploit, Burp Suite) com verificação de SHA dos pacotes. O PR não foi aceito, mas a discussão rendeu.',
		links: [
			{ label: 'Issue', href: 'https://github.com/basecamp/omarchy/issues/2958' },
			{ label: 'PR', href: 'https://github.com/basecamp/omarchy/pull/2959' },
		],
	},
	{
		title: 'Dados Abertos do Setor Elétrico Brasileiro',
		org: 'diegonerii/Dados-Abertos-Setor-Eletrico-Brasileiro · PR',
		period: 'abr 2025',
		text: 'Correção que destravou a instalação do pacote para quem usa pip, pipx, conda e venv.',
		links: [{ label: 'PR', href: 'https://github.com/diegonerii/Dados-Abertos-Setor-Eletrico-Brasileiro/pull/8' }],
	},
	{
		title: 'Comunidades',
		org: 'Reddit e Discord',
		period: '2021 – hoje',
		text: 'Respondendo dúvidas de quem está começando no r/brdev, r/linuxbrasil e r/programadoresbr, e nos Discords da He4rt, Alura, Rocketseat e Java Brasil.',
	},
];
