#!/usr/bin/env bash
set -Eeuo pipefail
PRODUCT=$(curl --fail --silent -X POST http://localhost:8080/api/catalog/products -H 'Content-Type: application/json' -d '{"name":"Teclado","price":150.00}')
ID=$(python3 -c 'import json,sys; print(json.load(sys.stdin)["id"])' <<<"$PRODUCT")
curl --fail --silent -X POST http://localhost:8080/api/orders/orders -H 'Content-Type: application/json' -d "{\"product_id\":$ID,\"quantity\":2}"
echo
curl --fail --silent http://localhost:8080/api/orders/orders
echo
