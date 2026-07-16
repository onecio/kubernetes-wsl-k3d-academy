# Kubernetes Lab — Do Zero ao SRE

Plataforma educacional interativa, acessível e de código aberto para aprender Kubernetes com WSL2, K3d e K3s, desde os fundamentos até práticas de SRE, DevOps e DevSecOps.

[![CI](https://github.com/onecio/kubernetes-wsl-k3d-academy/actions/workflows/ci.yml/badge.svg)](https://github.com/onecio/kubernetes-wsl-k3d-academy/actions/workflows/ci.yml)
[![GitHub Pages](https://github.com/onecio/kubernetes-wsl-k3d-academy/actions/workflows/pages.yml/badge.svg)](https://github.com/onecio/kubernetes-wsl-k3d-academy/actions/workflows/pages.yml)
[![CodeQL](https://github.com/onecio/kubernetes-wsl-k3d-academy/actions/workflows/codeql.yml/badge.svg)](https://github.com/onecio/kubernetes-wsl-k3d-academy/actions/workflows/codeql.yml)

## Acesso

- **GitHub Pages:** https://onecio.github.io/kubernetes-wsl-k3d-academy/
- **Repositório:** https://github.com/onecio/kubernetes-wsl-k3d-academy

## Stack

- [Astro 7](https://astro.build/) com geração estática
- [TypeScript](https://www.typescriptlang.org/) em modo estrito
- [React 19](https://react.dev/) islands para interatividade
- [Tailwind CSS 4](https://tailwindcss.com/)
- [MDX](https://mdxjs.com/) para conteúdo didático
- [Fuse.js](https://fusejs.io/) para busca local
- [Pagefind](https://pagefind.app/) para busca em produção
- [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) para testes
- [Playwright](https://playwright.dev/) para testes E2E
- [GitHub Actions](https://github.com/features/actions) para CI/CD

## Funcionalidades

- 6 trilhas de aprendizagem progressivas
- 47 lições baseadas no manual original
- 9 laboratórios práticos com código e manifests para download
- Glossário com 23 termos essenciais
- Explorador de comandos kubectl/helm/k3d
- Terminal simulado
- Explorador de YAML
- Quiz, flashcards e cenários de troubleshooting
- Simulador de rollout e rollback
- Painel de progresso local (export/import)
- Tema claro/escuro
- Busca global
- PWA

## Executar localmente

```bash
npm install --legacy-peer-deps
npm run dev
```

Abra http://localhost:4321.

## Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run check` | Type checking |
| `npm run lint` | ESLint |
| `npm run format:check` | Verifica formatação |
| `npm run test` | Testes unitários |
| `npm run test:e2e` | Testes E2E |
| `npm run test:a11y` | Testes de acessibilidade |
| `npm run validate:content` | Validação do conteúdo |
| `npm run build` | Build estático |
| `npm run check:links` | Verifica links |

## Estrutura

```
/├── .github/workflows      # CI, CD, CodeQL
├── docs/                  # Documentação do projeto
├── public/labs/           # Laboratórios para download
├── src/
│   ├── components/        # Componentes Astro e React
│   ├── content/lessons/   # Lições em MDX
│   ├── data/              # JSONs de lições, trilhas, glossário e labs
│   ├── features/          # Stores e lógica de domínio
│   ├── layouts/           # Layouts de página
│   ├── pages/             # Rotas Astro
│   ├── services/          # Busca e outros serviços
│   ├── styles/            # Design system
│   ├── types/             # Tipos TypeScript
│   └── utils/             # Helpers
├── tests/                 # Testes unitários, integração, E2E e a11y
```

## Contribuição

Leia [CONTRIBUTING.md](./CONTRIBUTING.md).

## Segurança

Leia [SECURITY.md](./SECURITY.md).

## Licença

[MIT](./LICENSE)
