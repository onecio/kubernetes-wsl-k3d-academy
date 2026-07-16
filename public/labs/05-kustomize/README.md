# Kustomize

Renderize sem aplicar:

```bash
kubectl kustomize overlays/dev
kubectl kustomize overlays/prod
```

Compare e aplique:

```bash
kubectl diff -k overlays/dev
kubectl apply -k overlays/dev
```
