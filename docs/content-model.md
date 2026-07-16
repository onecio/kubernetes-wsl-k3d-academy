# Modelo de conteúdo

## Tipos

- `Lesson`: unidade didática baseada em capítulos do manual.
- `Track`: agrupamento sequencial de lições.
- `Lab`: laboratório prático com arquivos em `public/labs/`.
- `GlossaryTerm`: termo técnico com definições simples e técnica.

## Fontes

- O manual `Manual_Pratico_Kubernetes_WSL2_K3d.md` foi convertido em 47 lições MDX.
- Os laboratórios foram copiados de `kubernetes-wsl-k3d-labs.zip` para `public/labs/`.
- O glossário estende o glossário original do manual.

## Validação

`npm run validate:content` verifica:

- IDs únicos
- Campos obrigatórios
- Slugs válidos
- Referências entre trilhas e lições
- Existência de diretórios de laboratório
