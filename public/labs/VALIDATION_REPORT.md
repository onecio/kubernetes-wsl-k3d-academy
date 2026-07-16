# Relatório de validação do pacote

Data de referência: 12 de julho de 2026.

## Verificações executadas neste pacote

- leitura sintática de todos os YAML não parametrizados, com detecção de chaves duplicadas;
- compilação sintática dos arquivos Python;
- verificação `bash -n` de todos os scripts shell;
- verificação estática de selectors de workloads e Services;
- verificação de Services referenciados por Ingress;
- verificação de referências internas a ConfigMaps e Secrets;
- verificação dos recursos e namespaces dos overlays Kustomize;
- verificação estrutural dos templates Helm e das chaves usadas em `values.yaml`;
- inspeção dos Dockerfiles, workflows e scripts operacionais.

## Limitação da validação local

O ambiente usado para produzir o pacote não possui daemon Docker, cluster Kubernetes, `kubectl`, Kustomize ou Helm executáveis e não dispõe de acesso de rede pelo shell. Portanto, imagens não foram construídas e os manifests não foram aplicados em um cluster nesta etapa.

O workflow `07-cicd/.github/workflows/ci.yaml` inclui `helm lint` e renderização dos overlays com `kubectl kustomize`. Após copiar o pacote para o repositório ou para o WSL2, execute também:

```bash
helm lint 06-helm/products
helm template products 06-helm/products -f 06-helm/products/values-dev.yaml
kubectl kustomize 05-kustomize/overlays/dev
kubectl kustomize 05-kustomize/overlays/prod
```

Em seguida, siga os laboratórios em ordem e valide o comportamento em execução conforme o manual.
