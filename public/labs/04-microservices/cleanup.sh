#!/usr/bin/env bash
set -Eeuo pipefail
kubectl delete namespace microshop --ignore-not-found
