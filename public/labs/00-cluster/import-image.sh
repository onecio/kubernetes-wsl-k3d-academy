#!/usr/bin/env bash
set -Eeuo pipefail
if [[ $# -ne 1 ]]; then
  echo "Uso: $0 NOME:TAG" >&2
  exit 1
fi
k3d image import "$1" --cluster lab-k8s
