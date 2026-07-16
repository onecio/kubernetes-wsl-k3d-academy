from __future__ import annotations
import os, time
import httpx, psycopg
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

DB_URL=os.environ['DATABASE_URL']
CATALOG_URL=os.getenv('CATALOG_URL','http://catalog:8000')
app=FastAPI(title='Orders Service',version='1.0.0')

class OrderCreate(BaseModel):
    product_id:int=Field(gt=0)
    quantity:int=Field(gt=0,le=100)

def initialize():
    for _ in range(30):
        try:
            with psycopg.connect(DB_URL) as c:
                c.execute('CREATE TABLE IF NOT EXISTS orders(id BIGSERIAL PRIMARY KEY,product_id BIGINT NOT NULL,quantity INT NOT NULL,total NUMERIC(12,2) NOT NULL)');c.commit()
            return
        except Exception: time.sleep(2)
    raise RuntimeError('database unavailable')

@app.on_event('startup')
def startup(): initialize()
@app.get('/health')
def health(): return {'status':'ok'}
@app.get('/orders')
def list_orders():
    with psycopg.connect(DB_URL) as c: rows=c.execute('SELECT id,product_id,quantity,total FROM orders ORDER BY id DESC').fetchall()
    return [{'id':r[0],'product_id':r[1],'quantity':r[2],'total':float(r[3])} for r in rows]
@app.post('/orders',status_code=201)
def create_order(o:OrderCreate):
    try:
        response=httpx.get(f'{CATALOG_URL}/products/{o.product_id}',timeout=5.0)
    except httpx.RequestError as exc:
        raise HTTPException(503,'Catálogo indisponível') from exc
    if response.status_code==404: raise HTTPException(400,'Produto inválido')
    response.raise_for_status(); product=response.json(); total=product['price']*o.quantity
    with psycopg.connect(DB_URL) as c:
        r=c.execute('INSERT INTO orders(product_id,quantity,total) VALUES(%s,%s,%s) RETURNING id',(o.product_id,o.quantity,total)).fetchone();c.commit()
    return {'id':r[0],'product_id':o.product_id,'quantity':o.quantity,'total':total}
