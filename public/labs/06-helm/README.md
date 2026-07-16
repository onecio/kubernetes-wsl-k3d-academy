# Helm

```bash
helm lint products
helm template products products -n products-helm -f products/values-dev.yaml
helm upgrade --install products products -n products-helm --create-namespace -f products/values-dev.yaml --wait --atomic
helm history products -n products-helm
helm rollback products 1 -n products-helm --wait
helm uninstall products -n products-helm
```
