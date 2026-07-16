#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"

if k3d cluster list | awk 'NR>1 {print $1}' | grep -qx lab-k8s; then
  echo "O cluster lab-k8s já existe. Use ./start-cluster.sh ou ./delete-cluster.sh."
  exit 0
fi

k3d cluster create --config k3d-cluster.yaml
kubectl wait --for=condition=Ready node --all --timeout=180s
kubectl get nodes -o wide
kubectl get pods -A
