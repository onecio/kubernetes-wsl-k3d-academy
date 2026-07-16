# Publicação

## GitHub Pages

O workflow `.github/workflows/pages.yml` executa o build e publica no GitHub Pages automaticamente a cada push na `main`.

## Base path

O `astro.config.mjs` lê as variáveis `GH_PAGES_SITE` e `GH_PAGES_BASE`. Para repositórios de projeto, configure `GH_PAGES_BASE=/NOME-DO-REPOSITORIO/`.

## Variáveis do repositório

- `GH_PAGES_SITE`: domínio público.
- `GH_PAGES_BASE`: caminho base (`/` para user/organization site).
