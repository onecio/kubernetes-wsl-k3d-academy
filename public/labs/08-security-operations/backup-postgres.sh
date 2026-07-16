#!/usr/bin/env bash
set -Eeuo pipefail
NS=${NS:-products}
POD=$(kubectl get pod -n "$NS" -l app.kubernetes.io/name=postgres -o jsonpath='{.items[0].metadata.name}')
mkdir -p backups
kubectl exec -n "$NS" "$POD" -- sh -c 'pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB"' > "backups/products-$(date +%Y%m%d-%H%M%S).sql"
echo "Backup concluído em backups/."
