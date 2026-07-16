from __future__ import annotations
import os
import httpx
from fastapi import FastAPI, Request, Response

CATALOG=os.getenv('CATALOG_URL','http://catalog:8000')
ORDERS=os.getenv('ORDERS_URL','http://orders:8000')
app=FastAPI(title='API Gateway',version='1.0.0')

@app.get('/health')
def health(): return {'status':'ok'}

async def proxy(request:Request,target:str,path:str):
    body=await request.body()
    async with httpx.AsyncClient(timeout=10.0) as client:
        r=await client.request(request.method,f'{target}/{path}',content=body,headers={'content-type':request.headers.get('content-type','application/json')})
    return Response(content=r.content,status_code=r.status_code,media_type=r.headers.get('content-type','application/json'))

@app.api_route('/api/catalog/{path:path}',methods=['GET','POST','PUT','PATCH','DELETE'])
async def catalog_proxy(request:Request,path:str): return await proxy(request,CATALOG,path)
@app.api_route('/api/orders/{path:path}',methods=['GET','POST','PUT','PATCH','DELETE'])
async def orders_proxy(request:Request,path:str): return await proxy(request,ORDERS,path)
