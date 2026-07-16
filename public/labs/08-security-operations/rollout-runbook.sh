#!/usr/bin/env bash
set -Eeuo pipefail
NAMESPACE=${NAMESPACE:-products}
DEPLOYMENT=${DEPLOYMENT:-products-api}
NEW_IMAGE=${1:-}
if [[ -z "$NEW_IMAGE" ]]; then echo "Uso: $0 repositorio/imagem:tag"; exit 1; fi

kubectl config current-context
kubectl get deployment "$DEPLOYMENT" -n "$NAMESPACE"
kubectl set image "deployment/$DEPLOYMENT" api="$NEW_IMAGE" -n "$NAMESPACE" --record
if ! kubectl rollout status "deployment/$DEPLOYMENT" -n "$NAMESPACE" --timeout=300s; then
  echo "Rollout falhou; iniciando rollback" >&2
  kubectl rollout undo "deployment/$DEPLOYMENT" -n "$NAMESPACE"
  kubectl rollout status "deployment/$DEPLOYMENT" -n "$NAMESPACE" --timeout=300s
  exit 1
fi
kubectl rollout history "deployment/$DEPLOYMENT" -n "$NAMESPACE"
