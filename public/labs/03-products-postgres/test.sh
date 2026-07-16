#!/usr/bin/env bash
set -Eeuo pipefail
curl --fail --silent -X POST http://localhost:8080/api/products \
  -H 'Content-Type: application/json' \
  -d '{"name":"Produto de teste","price":19.90}'
curl --fail --silent http://localhost:8080/api/products
echo
kubectl get pods,pvc -n products -o wide
