# carlinhoshk.github.io

Site pessoal, portfólio e blog de Carlos Oliveira, feito com [Astro](https://astro.build) e publicado no GitHub Pages:
**https://carlinhoshk.github.io**

## Rodando localmente

Precisa de Node 24 (fixado em `.tool-versions`, funciona com mise/asdf).

```sh
npm install
npm run dev        # http://localhost:4321 (a busca só funciona no build)
npm run build      # busca os repositórios, gera dist/ e o índice de busca
npm run preview    # serve o dist/ para conferir o build
npm run check      # checagem de tipos
```

## Escrevendo um post

Crie um arquivo em `src/content/blog/`. O nome do arquivo vira a URL (`meu-post.md` → `/blog/meu-post/`).

```md
---
title: "Título do post"
description: "Uma ou duas frases. Aparece na listagem, no RSS e no preview de links."
date: 2026-10-19
tags:
  - linux
  - tutorial
draft: true # opcional: rascunhos só aparecem no npm run dev
---

## Primeira seção

Os títulos `##` e `###` montam o sumário lateral automaticamente.

![Texto alternativo da imagem](./images/minha-imagem.png)
```

- Imagens ficam em `src/content/blog/images/` e são referenciadas com caminho relativo. O build converte para WebP e redimensiona.
- Opcionalmente, `cover: ./images/capa.png` define a imagem de compartilhamento (Open Graph) do post.
- `==texto==` do Obsidian não é Markdown padrão: use `<mark>texto</mark>`.

## Onde editar cada coisa

| O quê | Arquivo |
| --- | --- |
| Nome, e-mail, links sociais, repositórios ocultos | `src/consts.ts` |
| Sobre, skills, certificações, formação, open source | `src/data/perfil.ts` |
| Foto | `src/assets/perfil.jpg` |
| Currículo | `public/curriculo.pdf` |
| Cores e tipografia | `src/styles/global.css` (tokens no topo) |

## Projetos

`scripts/fetch-repos.mjs` roda antes de cada build e salva os repositórios públicos (sem forks e arquivados) em
`src/data/repos.json`. Se a API do GitHub falhar, o build usa o último snapshot salvo. Para esconder um repositório,
adicione o nome em `REPOS_EXCLUDED` no `src/consts.ts`. Descrição e tópicos vêm do próprio GitHub.

## Deploy

O workflow `.github/workflows/deploy.yml` builda e publica no GitHub Pages a cada push na `master`, e também toda
segunda-feira (para atualizar a lista de repositórios). Em _Settings → Pages_, a fonte precisa estar como
**GitHub Actions**.

## Blog antigo

Os posts do antigo `carlinhoshk.github.io/cblog/` (Hugo) foram migrados para cá. As URLs antigas redirecionam para as
novas (`src/pages/cblog/[...path].astro` e o `404`).
