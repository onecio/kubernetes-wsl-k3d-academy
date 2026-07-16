#!/usr/bin/env bash
set -Eeuo pipefail

echo "== Contexto atual =="
kubectl config current-context

echo "== Informações do cluster =="
kubectl cluster-info

echo "== Nós =="
kubectl get nodes -o wide

echo "== Componentes =="
kubectl get pods -A

echo "== Classes de armazenamento e ingresso =="
kubectl get storageclass
kubectl get ingressclass

echo "== Diagnóstico resumido =="
kubectl get --raw='/readyz?verbose' || true
