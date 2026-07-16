# Contribuindo com o Kubernetes Lab

Obrigado pelo interesse em contribuir!

## Como contribuir

1. Abra uma issue descrevendo a melhoria ou o bug.
2. Faça um fork do repositório.
3. Crie uma branch descritiva: `feat/nome-da-melhoria` ou `fix/nome-do-bug`.
4. Commit com mensagens claras em português ou inglês.
5. Abra um pull request.

## Padrões de código

- TypeScript estrito.
- ESLint e Prettier devem passar.
- Componentes Astro para conteúdo estático; React apenas quando necessário para interatividade.
- Testes para novas funcionalidades.
- Acessibilidade WCAG 2.2 AA.

## Validação local

```bash
npm run lint
npm run format:check
npm run test
npm run validate:content
npm run build
```

## Conteúdo

- Não publique credenciais, tokens ou dados pessoais.
- Mantenha exemplos didáticos compatíveis com K3d e K3s.
- Use português brasileiro como idioma principal.
