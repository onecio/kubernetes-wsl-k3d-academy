#!/usr/bin/env bash
set -Eeuo pipefail
curl --fail --silent http://localhost:8080/api/notes >/dev/null
curl --fail --silent -X POST http://localhost:8080/api/notes \
  -H 'Content-Type: application/json' \
  -d '{"text":"Minha primeira nota persistente"}'
curl --fail --silent http://localhost:8080/api/notes
echo
kubectl get pods,pvc -n notes -o wide
