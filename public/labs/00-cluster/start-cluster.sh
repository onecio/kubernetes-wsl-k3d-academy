#!/usr/bin/env bash
set -Eeuo pipefail
k3d cluster start lab-k8s
kubectl config use-context k3d-lab-k8s
kubectl wait --for=condition=Ready node --all --timeout=180s
kubectl get nodes
