#!/usr/bin/env bash
set -Eeuo pipefail
kubectl delete namespace homepage --ignore-not-found
