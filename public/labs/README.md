# Laboratórios Kubernetes no Windows 11 com WSL2, K3d e K3s

Este pacote acompanha o **Manual Prático de Kubernetes no Windows 11 com WSL2, K3d e K3s**.

## Estrutura

- `00-cluster`: configuração e scripts do cluster local.
- `01-homepage`: página estática usando ConfigMap, Deployment, Service e Ingress.
- `02-notes-sqlite`: frontend + API FastAPI + SQLite em volume persistente.
- `03-products-postgres`: frontend + API FastAPI + PostgreSQL em StatefulSet.
- `04-microservices`: frontend + API Gateway + catálogo + pedidos + PostgreSQL.
- `05-kustomize`: exemplo de base e overlays de desenvolvimento e produção.
- `06-helm`: Helm Chart completo para a aplicação de produtos.
- `07-cicd`: exemplos de GitHub Actions, CodeQL, build/push e deploy.
- `08-security-operations`: RBAC, políticas de rede, quotas, HPA, PDB e runbooks.

## Ordem recomendada

1. Crie o cluster com `00-cluster/create-cluster.sh`.
2. Execute os laboratórios `01`, `02`, `03` e `04`, nessa ordem.
3. Reimplante a aplicação de produtos usando Kustomize e Helm.
4. Estude os workflows de CI/CD e os artefatos de segurança.

Todos os comandos devem ser executados dentro do Ubuntu no WSL2, salvo quando o manual indicar PowerShell.

## Observações operacionais

- Os namespaces dos laboratórios aplicam o perfil **Pod Security restricted**.
- O PostgreSQL Alpine é executado didaticamente com UID/GID `70`, utilizado pelo usuário `postgres` nessa variante da imagem. Ao trocar a distribuição da imagem, valide o UID antes do deploy.
- Contêineres Nginx com filesystem somente leitura recebem um `emptyDir` em `/tmp`, necessário para arquivos temporários do processo.
- Senhas presentes nos manifests são apenas para laboratório; produção deve usar cofre de segredos e rotação.
