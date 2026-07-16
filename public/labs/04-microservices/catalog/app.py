from __future__ import annotations
import os, time
import psycopg
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

DB_URL = os.environ['DATABASE_URL']
app = FastAPI(title='Catalog Service', version='1.0.0')

class Product(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    price: float = Field(gt=0)

def initialize():
    for _ in range(30):
        try:
            with psycopg.connect(DB_URL) as c:
                c.execute('CREATE TABLE IF NOT EXISTS products(id BIGSERIAL PRIMARY KEY,name TEXT NOT NULL,price NUMERIC(12,2) NOT NULL)')
                c.commit()
            return
        except Exception:
            time.sleep(2)
    raise RuntimeError('database unavailable')

@app.on_event('startup')
def startup(): initialize()

@app.get('/health')
def health(): return {'status':'ok'}

@app.get('/products')
def list_products():
    with psycopg.connect(DB_URL) as c:
        rows=c.execute('SELECT id,name,price FROM products ORDER BY id').fetchall()
    return [{'id':r[0],'name':r[1],'price':float(r[2])} for r in rows]

@app.get('/products/{product_id}')
def get_product(product_id:int):
    with psycopg.connect(DB_URL) as c:
        r=c.execute('SELECT id,name,price FROM products WHERE id=%s',(product_id,)).fetchone()
    if not r: raise HTTPException(404,'Produto não encontrado')
    return {'id':r[0],'name':r[1],'price':float(r[2])}

@app.post('/products',status_code=201)
def create_product(p:Product):
    with psycopg.connect(DB_URL) as c:
        r=c.execute('INSERT INTO products(name,price) VALUES(%s,%s) RETURNING id',(p.name,p.price)).fetchone();c.commit()
    return {'id':r[0],'name':p.name,'price':p.price}
