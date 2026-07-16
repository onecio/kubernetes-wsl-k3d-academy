#!/usr/bin/env bash
set -Eeuo pipefail
kubectl delete namespace products --ignore-not-found
