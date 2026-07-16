#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"

docker build -t lab/notes-api:1.0.0 backend
docker build -t lab/notes-web:1.0.0 frontend
k3d image import lab/notes-api:1.0.0 lab/notes-web:1.0.0 --cluster lab-k8s
kubectl apply -f manifests/all.yaml
kubectl rollout status deployment/notes-api -n notes --timeout=180s
kubectl rollout status deployment/notes-web -n notes --timeout=180s
kubectl get all,pvc,ingress -n notes
