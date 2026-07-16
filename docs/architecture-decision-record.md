# Architecture Decision Record

## ADR 001: Astro como framework estático

### Contexto

Necessidade de publicar no GitHub Pages com bom desempenho, acessibilidade e interatividade seletiva.

### Decisão

Usar Astro 7 com React islands.

### Consequências

- Menor JavaScript no cliente.
- Roteamento baseado em arquivos simples.
- MDX nativo para conteúdo.
- Interatividade só onde necessário.

## ADR 002: localStorage para progresso

### Contexto

Requisito de persistência local sem backend.

### Decisão

Zustand + localStorage, com exportação/importação JSON.

### Consequências

- Nenhum servidor necessário.
- Dados podem ser migrados entre dispositivos.
- Limite de ~5 MB do localStorage é suficiente para progresso.
