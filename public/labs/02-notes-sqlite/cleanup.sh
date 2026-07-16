#!/usr/bin/env bash
set -Eeuo pipefail
kubectl delete namespace notes --ignore-not-found
