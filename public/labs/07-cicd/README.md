# CI/CD

Os arquivos desta pasta são modelos. Copie `.github` para a raiz do seu repositório.

Para laboratório, `KUBE_CONFIG_DATA` pode conter o kubeconfig codificado em Base64. Para produção em nuvem, prefira OIDC, identidades de curta duração, GitHub Environments com aprovação e, quando possível, GitOps.

Gere o segredo de laboratório:

```bash
base64 -w 0 ~/.kube/config
```

Nunca faça commit do kubeconfig ou de senhas.
