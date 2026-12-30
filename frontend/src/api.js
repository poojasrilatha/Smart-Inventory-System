const BASE = 'https://smart-inventory-system-production-d971eb77.up.railway.app/api'
async function request(path, options={}) {
 const res=await fetch(BASE+path,{headers:{'Content-Type':'application/json'},...options})
 const data=res.status===204?null:await res.json().catch(()=>null)
 if(!res.ok) throw new Error(data?.error||'Request failed')
 return data
}
export const api={
 dashboard:()=>request('/dashboard'),
 products:()=>request('/products'),
 saveProduct:(p)=>request(p.id?`/products/${p.id}`:'/products',{method:p.id?'PUT':'POST',body:JSON.stringify(p)}),
 deleteProduct:(id)=>request(`/products/${id}`,{method:'DELETE'}),
 batches:()=>request('/batches'),
 alerts:()=>request('/batches/alerts'),
 addBatch:(b)=>request('/batches',{method:'POST',body:JSON.stringify(b)}),
 sales:()=>request('/sales'),
 addSale:(s)=>request('/sales',{method:'POST',body:JSON.stringify(s)})
}
