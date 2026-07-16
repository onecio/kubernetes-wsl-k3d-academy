#!/usr/bin/env bash
set -Eeuo pipefail
if [[ $# -ne 1 ]]; then echo "Uso: $0 arquivo.sql"; exit 1; fi
NS=${NS:-products}
POD=$(kubectl get pod -n "$NS" -l app.kubernetes.io/name=postgres -o jsonpath='{.items[0].metadata.name}')
kubectl exec -i -n "$NS" "$POD" -- sh -c 'psql -U "$POSTGRES_USER" "$POSTGRES_DB"' < "$1"
