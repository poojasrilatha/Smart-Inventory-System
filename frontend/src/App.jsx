import {useEffect,useState} from 'react'
import {api} from './api'
import {Boxes,LayoutDashboard,Package,CalendarClock,ShoppingCart,RefreshCw,Plus,Trash2,Edit3,AlertTriangle} from 'lucide-react'

const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(n||0))
const blank={name:'',sku:'',category:'General',price:'',quantity:0,minimumStock:5}

export default function App(){
 const [tab,setTab]=useState('Dashboard'),[dash,setDash]=useState({}),[products,setProducts]=useState([]),[alerts,setAlerts]=useState({expired:[],nearExpiry:[]}),[sales,setSales]=useState([])
 const [form,setForm]=useState(blank),[editing,setEditing]=useState(false),[batch,setBatch]=useState({productId:'',batchCode:'',quantity:1,expiryDate:''}),[sale,setSale]=useState({productId:'',quantity:1}),[message,setMessage]=useState('')
 async function load(){try{const [d,p,a,s]=await Promise.all([api.dashboard(),api.products(),api.alerts(),api.sales()]);setDash(d);setProducts(p);setAlerts(a);setSales(s)}catch(e){setMessage(e.message)}}
 useEffect(()=>{load()},[])
 async function run(fn){try{await fn();setMessage('Saved successfully');setForm(blank);setEditing(false);load()}catch(e){setMessage(e.message)}}
 function edit(p){setForm({...p});setEditing(true);setTab('Products')}
 const nav=[['Dashboard',LayoutDashboard],['Products',Package],['Batches & Expiry',CalendarClock],['Sales',ShoppingCart]]
 return <div className="layout">
  <aside className="sidebar"><div className="brand"><div className="brandIcon"><Boxes/></div><div><b>StockWise</b><small>Inventory management</small></div></div>
   <div className="navLabel">WORKSPACE</div>{nav.map(([name,Icon])=><button key={name} className={'nav '+(tab===name?'active':'')} onClick={()=>setTab(name)}><Icon size={18}/>{name}</button>)}
   <div className="sideBottom"><span className="online"></span> System connected</div>
  </aside>
  <main className="main"><header><div><div className="eyebrow">INVENTORY MANAGEMENT</div><h1>{tab}</h1></div><button className="refresh" onClick={load}><RefreshCw size={16}/> Refresh</button></header>
   {message&&<div className="message" onClick={()=>setMessage('')}>{message} <span>×</span></div>}
   {tab==='Dashboard'&&<><div className="cards">
    <Card title="Total products" value={dash.totalProducts??0} icon={<Package/>} tone="blue"/>
    <Card title="Units in stock" value={dash.totalUnits??0} icon={<Boxes/>} tone="purple"/>
    <Card title="Low stock items" value={dash.lowStockCount??0} icon={<AlertTriangle/>} tone="orange"/>
    <Card title="Expiry alerts" value={dash.expiryAlertCount??0} icon={<CalendarClock/>} tone="red"/>
   </div><div className="panel"><div className="panelHead"><div><h2>Inventory overview</h2><p>Current stock status across your products</p></div><button className="textBtn" onClick={()=>setTab('Products')}>View products →</button></div>
    <div className="tableWrap"><table><thead><tr><th>PRODUCT</th><th>SKU</th><th>CATEGORY</th><th>QUANTITY</th><th>STATUS</th></tr></thead><tbody>{products.slice(0,8).map(p=><tr key={p.id}><td className="productName">{p.name}</td><td>{p.sku||'—'}</td><td>{p.category}</td><td>{p.quantity}</td><td><Status p={p}/></td></tr>)}</tbody></table>{!products.length&&<Empty text="No products yet. Add your first product to get started."/>}</div>
   </div><div className="panel"><div className="panelHead"><div><h2>Expiry watchlist</h2><p>Products already expired or expiring within 30 days</p></div><span className="badge red">{(alerts.expired?.length||0)+(alerts.nearExpiry?.length||0)} alerts</span></div><ExpiryList alerts={alerts}/></div></>}
   {tab==='Products'&&<><div className="panel"><div className="panelHead"><div><h2>{editing?'Update product':'Add a product'}</h2><p>Maintain product details and minimum stock threshold</p></div></div><form className="formGrid" onSubmit={e=>{e.preventDefault();run(()=>api.saveProduct({...form,price:Number(form.price),quantity:Number(form.quantity),minimumStock:Number(form.minimumStock)}))}}>
    <Field label="Product name"><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Whole wheat flour"/></Field>
    <Field label="SKU"><input value={form.sku||''} onChange={e=>setForm({...form,sku:e.target.value})} placeholder="e.g. WHF-001"/></Field>
    <Field label="Category"><input value={form.category||''} onChange={e=>setForm({...form,category:e.target.value})} placeholder="e.g. Grocery"/></Field>
    <Field label="Unit price (₹)"><input required min="0" type="number" step="0.01" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></Field>
    <Field label="Opening quantity"><input required min="0" type="number" value={form.quantity} onChange={e=>setForm({...form,quantity:e.target.value})}/></Field>
    <Field label="Low-stock threshold"><input required min="0" type="number" value={form.minimumStock} onChange={e=>setForm({...form,minimumStock:e.target.value})}/></Field>
    <div className="formActions"><button className="primary"><Plus size={16}/>{editing?'Update product':'Add product'}</button>{editing&&<button type="button" className="secondary" onClick={()=>{setForm(blank);setEditing(false)}}>Cancel</button>}</div>
   </form></div><div className="panel"><div className="panelHead"><div><h2>Product catalogue</h2><p>{products.length} products registered</p></div></div><ProductTable products={products} edit={edit} remove={id=>run(()=>api.deleteProduct(id))}/></div></>}
   {tab==='Batches & Expiry'&&<><div className="panel"><div className="panelHead"><div><h2>Add product batch</h2><p>Track expiry dates separately for each incoming batch</p></div></div><form className="formGrid" onSubmit={e=>{e.preventDefault();run(()=>api.addBatch({product:{id:Number(batch.productId)},batchCode:batch.batchCode,quantity:Number(batch.quantity),expiryDate:batch.expiryDate}))}}>
    <Field label="Product"><select required value={batch.productId} onChange={e=>setBatch({...batch,productId:e.target.value})}><option value="">Select product</option>{products.map(p=><option value={p.id} key={p.id}>{p.name}</option>)}</select></Field>
    <Field label="Batch code"><input required value={batch.batchCode} onChange={e=>setBatch({...batch,batchCode:e.target.value})} placeholder="e.g. LOT-2026-01"/></Field>
    <Field label="Batch quantity"><input required min="1" type="number" value={batch.quantity} onChange={e=>setBatch({...batch,quantity:e.target.value})}/></Field>
    <Field label="Expiry date"><input required type="date" value={batch.expiryDate} onChange={e=>setBatch({...batch,expiryDate:e.target.value})}/></Field>
    <div className="formActions"><button className="primary"><Plus size={16}/>Add batch</button></div>
   </form></div><div className="panel"><div className="panelHead"><div><h2>Expiry alerts</h2><p>Expired and next 30 days</p></div></div><ExpiryList alerts={alerts}/></div></>}
   {tab==='Sales'&&<><div className="panel"><div className="panelHead"><div><h2>Record a sale</h2><p>Stock quantity is reduced automatically after a sale</p></div></div><form className="formGrid" onSubmit={e=>{e.preventDefault();run(()=>api.addSale({productId:Number(sale.productId),quantity:Number(sale.quantity)}))}}>
    <Field label="Product"><select required value={sale.productId} onChange={e=>setSale({...sale,productId:e.target.value})}><option value="">Select product</option>{products.map(p=><option value={p.id} key={p.id}>{p.name} (available: {p.quantity})</option>)}</select></Field>
    <Field label="Quantity sold"><input required min="1" type="number" value={sale.quantity} onChange={e=>setSale({...sale,quantity:e.target.value})}/></Field>
    <div className="formActions"><button className="primary"><ShoppingCart size={16}/>Record sale</button></div>
   </form></div><div className="panel"><div className="panelHead"><div><h2>Recent sales</h2><p>Latest 20 transactions</p></div><strong className="revenue">{money(dash.totalRevenue)}</strong></div><div className="tableWrap"><table><thead><tr><th>PRODUCT</th><th>QUANTITY</th><th>UNIT PRICE</th><th>TOTAL</th><th>DATE</th></tr></thead><tbody>{sales.map(s=><tr key={s.id}><td className="productName">{s.product?.name}</td><td>{s.quantity}</td><td>{money(s.unitPrice)}</td><td>{money(s.total)}</td><td>{s.soldAt?new Date(s.soldAt).toLocaleString():'—'}</td></tr>)}</tbody></table>{!sales.length&&<Empty text="No sales recorded yet."/ >}</div></div></>}
  </main>
 </div>
}
function Card({title,value,icon,tone}){return <div className="stat"><div className={'statIcon '+tone}>{icon}</div><div><p>{title}</p><strong>{value}</strong></div></div>}
function Field({label,children}){return <label className="field"><span>{label}</span>{children}</label>}
function Status({p}){return <span className={'badge '+(p.quantity<=p.minimumStock?'orange':'green')}>{p.quantity<=p.minimumStock?'Low stock':'In stock'}</span>}
function Empty({text}){return <div className="empty">{text}</div>}
function ProductTable({products,edit,remove}){return <div className="tableWrap"><table><thead><tr><th>PRODUCT</th><th>SKU</th><th>CATEGORY</th><th>PRICE</th><th>STOCK</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{products.map(p=><tr key={p.id}><td className="productName">{p.name}</td><td>{p.sku||'—'}</td><td>{p.category}</td><td>{money(p.price)}</td><td>{p.quantity}</td><td><Status p={p}/></td><td><button className="iconBtn" onClick={()=>edit(p)} title="Edit"><Edit3 size={16}/></button><button className="iconBtn danger" onClick={()=>{if(confirm('Delete this product?'))remove(p.id)}} title="Delete"><Trash2 size={16}/></button></td></tr>)}</tbody></table>{!products.length&&<Empty text="No products found. Add your first product above."/ >}</div>}
function ExpiryList({alerts}){const rows=[...(alerts.expired||[]).map(b=>({...b,state:'Expired'})),...(alerts.nearExpiry||[]).map(b=>({...b,state:'Near expiry'}))];return <div className="tableWrap"><table><thead><tr><th>PRODUCT</th><th>BATCH</th><th>QUANTITY</th><th>EXPIRY DATE</th><th>STATUS</th></tr></thead><tbody>{rows.map(b=><tr key={b.id}><td className="productName">{b.product?.name}</td><td>{b.batchCode}</td><td>{b.quantity}</td><td>{b.expiryDate}</td><td><span className={'badge '+(b.state==='Expired'?'red':'orange')}>{b.state}</span></td></tr>)}</tbody></table>{!rows.length&&<Empty text="No expiry alerts. Add batches to monitor product expiry."/ >}</div>}
