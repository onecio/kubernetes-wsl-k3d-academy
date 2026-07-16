#!/usr/bin/env bash
set -Eeuo pipefail
curl --fail --show-error --silent http://localhost:8080 | grep -q 'Kubernetes operacional'
echo "Teste HTTP concluído com sucesso."
kubectl get pods -n homepage -o wide
