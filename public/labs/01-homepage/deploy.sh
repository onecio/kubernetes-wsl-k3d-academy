#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"
kubectl apply -f manifests/all.yaml
kubectl rollout status deployment/homepage -n homepage --timeout=120s
kubectl get all,ingress,configmap -n homepage
printf '\nAbra http://localhost:8080 ou execute: curl http://localhost:8080\n'
