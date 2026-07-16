from __future__ import annotations

import os
import time
from contextlib import contextmanager

import psycopg
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

DATABASE_URL = os.environ["DATABASE_URL"]
app = FastAPI(title="Products API", version="1.0.0")


class ProductCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    price: float = Field(gt=0)


@contextmanager
def connection():
    with psycopg.connect(DATABASE_URL) as conn:
        yield conn


def initialize() -> None:
    last_error: Exception | None = None
    for _ in range(30):
        try:
            with connection() as conn:
                conn.execute(
                    """CREATE TABLE IF NOT EXISTS products (
                    id BIGSERIAL PRIMARY KEY,
                    name VARCHAR(120) NOT NULL,
                    price NUMERIC(12,2) NOT NULL CHECK (price > 0)
                    )"""
                )
                conn.commit()
            return
        except Exception as exc:  # noqa: BLE001
            last_error = exc
            time.sleep(2)
    raise RuntimeError("Banco indisponível") from last_error


@app.on_event("startup")
def startup() -> None:
    initialize()


@app.get("/health")
def health() -> dict[str, str]:
    with connection() as conn:
        conn.execute("SELECT 1").fetchone()
    return {"status": "ok"}


@app.get("/api/products")
def list_products() -> list[dict[str, object]]:
    with connection() as conn:
        rows = conn.execute("SELECT id, name, price FROM products ORDER BY id DESC").fetchall()
    return [{"id": row[0], "name": row[1], "price": float(row[2])} for row in rows]


@app.post("/api/products", status_code=201)
def create_product(product: ProductCreate) -> dict[str, object]:
    with connection() as conn:
        row = conn.execute(
            "INSERT INTO products(name, price) VALUES (%s, %s) RETURNING id",
            (product.name, product.price),
        ).fetchone()
        conn.commit()
    if row is None:
        raise HTTPException(status_code=500, detail="Falha ao criar produto")
    return {"id": row[0], "name": product.name, "price": product.price}
