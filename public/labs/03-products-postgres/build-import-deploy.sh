#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"
docker build -t lab/products-api:1.0.0 backend
docker build -t lab/products-web:1.0.0 frontend
k3d image import lab/products-api:1.0.0 lab/products-web:1.0.0 --cluster lab-k8s
kubectl apply -f manifests/all.yaml
kubectl rollout status statefulset/postgres -n products --timeout=240s
kubectl rollout status deployment/products-api -n products --timeout=240s
kubectl rollout status deployment/products-web -n products --timeout=180s
kubectl get all,pvc,ingress,secrets -n products
