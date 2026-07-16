#!/usr/bin/env bash
set -Eeuo pipefail
NS=${1:-default}
echo "== Recursos =="; kubectl get all,ingress,pvc -n "$NS" -o wide || true
echo "== Eventos recentes =="; kubectl get events -n "$NS" --sort-by=.metadata.creationTimestamp | tail -n 30 || true
echo "== Pods não prontos =="; kubectl get pods -n "$NS" --field-selector=status.phase!=Running || true
echo "Use: kubectl describe pod NOME -n $NS"
echo "Use: kubectl logs NOME -n $NS --all-containers --tail=200"
