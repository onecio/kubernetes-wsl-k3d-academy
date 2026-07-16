# Arquitetura

## Visão geral

A plataforma é um site estático gerado por Astro, publicado no GitHub Pages. A interatividade é implementada com React islands, Zustand para estado local e localStorage para persistência.

## Stack

- Astro 7 (SSG)
- TypeScript strict
- React 19 islands
- Tailwind CSS 4
- MDX para conteúdo
- Fuse.js + Pagefind para busca
- Vitest + Testing Library + Playwright

## Decisões arquiteturais

1. **Astro em vez de Next.js**: menor quantidade de JavaScript no cliente, melhor para desempenho e GitHub Pages estático.
2. **React islands**: apenas componentes que precisam de interatividade carregam JavaScript.
3. **localStorage/Zustand**: progresso do estudante sem backend.
4. **GitHub Pages**: hospedagem gratuita, integrada com GitHub Actions.

## Diagrama

```text
GitHub Actions CI
       |
       v
Astro build  --->  dist/
       |
       v
GitHub Pages
       |
       v
Navegador (React islands + localStorage)
```
