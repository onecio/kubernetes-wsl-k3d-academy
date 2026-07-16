#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"
for service in catalog orders gateway; do docker build -t "lab/${service}:1.0.0" "$service"; done
docker build -t lab/microshop-web:1.0.0 frontend
k3d image import lab/catalog:1.0.0 lab/orders:1.0.0 lab/gateway:1.0.0 lab/microshop-web:1.0.0 --cluster lab-k8s
kubectl apply -f manifests/all.yaml
kubectl rollout status statefulset/postgres -n microshop --timeout=240s
for deployment in catalog orders gateway frontend; do kubectl rollout status "deployment/$deployment" -n microshop --timeout=240s; done
kubectl get all,pvc,ingress,pdb -n microshop
