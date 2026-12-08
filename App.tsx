import { useState, type FormEvent } from 'react'
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom'
import { ArrowRight, Atom, BadgeCheck, ChevronRight, FlaskConical, Menu, Microscope, Search, ShieldCheck, ShoppingBag, X, Instagram, Mail, MessageCircle, Plus, Minus, Trash2, LockKeyhole, LayoutDashboard, Package, Settings, ClipboardList, LogOut } from 'lucide-react'
import { products, Product } from './data/products'
import { supabase, isSupabaseConfigured } from './lib/supabase'

type CartLine = { product: Product; quantity: number }
const money = (n: number | null) => n === null ? 'Price pending' : new Intl.NumberFormat('en-US', { style: 'currency', currency: import.meta.env.VITE_STORE_CURRENCY || 'USD' }).format(n)

function Header({ count }: { count: number }) {
  const [open, setOpen] = useState(false)
  return <header className="header"><div className="container nav-wrap">
    <Link to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark"><Atom size={22}/></span><span>VALIDATED<span className="brand-light">PEPTIDES</span><small>RESEARCH. DOCUMENTED.</small></span></Link>
    <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links show' : 'nav-links'}>
      <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink><NavLink to="/shop" onClick={() => setOpen(false)}>Catalog</NavLink><NavLink to="/quality" onClick={() => setOpen(false)}>Quality</NavLink><NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink><NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
      <Link to="/cart" className="cart-link" onClick={() => setOpen(false)}><ShoppingBag size={17}/> Cart <span>{count}</span></Link>
    </nav>
  </div></header>
}

function Footer() {
  return <footer className="footer"><div className="container footer-grid"><div><Link to="/" className="brand footer-brand"><span className="brand-mark"><Atom size={22}/></span><span>VALIDATED<span className="brand-light">PEPTIDES</span><small>RESEARCH. DOCUMENTED.</small></span></Link><p className="muted footer-copy">A documentation-first research information platform built around transparency and scientific integrity.</p></div><div><h4>Explore</h4><Link to="/shop">Catalog</Link><Link to="/quality">Quality standards</Link><Link to="/about">About us</Link></div><div><h4>Information</h4><Link to="/contact">Contact</Link><Link to="/privacy">Privacy</Link><Link to="/admin">Administrator</Link></div><div><h4>Important notice</h4><p className="muted small">Listings are informational placeholders until authorization, inventory and supporting documentation have been verified. Not for human or veterinary use.</p></div></div><div className="container copyright">© {new Date().getFullYear()} Validated Peptides. All rights reserved.</div></footer>
}

function ProductCard({ product }: { product: Product }) {
  return <article className="product-card"><Link to={`/products/${product.slug}`} className="product-image"><img src={product.image} alt="" /><span className="product-chip">{product.availability}</span></Link><div className="product-info"><div className="eyebrow">{product.category}</div><h3><Link to={`/products/${product.slug}`}>{product.name}</Link></h3><p>{product.description}</p><div className="product-bottom"><strong>{money(product.price)}</strong><Link to={`/products/${product.slug}`} className="text-link">View details <ArrowRight size={15}/></Link></div></div></article>
}

function Home() {
  return <>
    <section className="hero"><div className="hero-grid"></div><div className="container hero-content"><div className="hero-copy"><div className="eyebrow light-eyebrow"><span></span> SCIENCE. TRANSPARENCY. INTEGRITY.</div><h1>Precision in every<br/><em>detail.</em></h1><p>A documentation-first approach to research materials. Explore catalog information, quality standards and transparent product records.</p><div className="hero-actions"><Link to="/shop" className="btn btn-primary">Explore catalog <ArrowRight size={17}/></Link><Link to="/quality" className="btn btn-outline">Our standards</Link></div><div className="hero-note"><ShieldCheck size={17}/> Documentation-led. Transparency-focused.</div></div><div className="hero-visual"><div className="orb orb-one"></div><div className="orb orb-two"></div><div className="hero-panel"><div className="panel-top"><span>VP / LAB NOTES</span><span className="live-dot"></span></div><div className="molecule"><Atom size={108} strokeWidth={0.8}/></div><div className="panel-data"><div><small>QUALITY APPROACH</small><strong>Evidence first</strong></div><div><small>TRACEABILITY</small><strong>Batch records</strong></div></div><div className="panel-line"></div><div className="panel-caption"><FlaskConical size={15}/> SCIENTIFIC DOCUMENTATION</div></div></div></div><div className="hero-bottom"><div className="container hero-bottom-inner"><span>BUILT ON TRANSPARENCY</span><span>DOCUMENTATION MATTERS</span><span>RESEARCH INTEGRITY</span></div></div></section>
    <section className="trust-strip"><div className="container trust-grid"><div><BadgeCheck/><span><b>Transparent records</b><small>Clear product information</small></span></div><div><Microscope/><span><b>Testing documentation</b><small>Evidence-led quality claims</small></span></div><div><ShieldCheck/><span><b>Responsible standards</b><small>Compliance-conscious approach</small></span></div></div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><div className="eyebrow">THE CATALOG</div><h2>Explore our <em>listings.</em></h2><p>Browse the catalog and review available product documentation.</p></div><Link to="/shop" className="text-link">View all listings <ArrowRight size={16}/></Link></div><div className="product-grid">{products.slice(0,3).map(p=><ProductCard key={p.id} product={p}/>)}</div></div></section>
    <section className="quality-band"><div className="container quality-band-inner"><div className="quality-icon"><FlaskConical size={34}/></div><div><div className="eyebrow light-eyebrow">OUR APPROACH</div><h2>Trust is built on<br/><em>what can be verified.</em></h2><p>We believe quality statements should be supported by traceable records and accessible documentation—not assumptions.</p><Link to="/quality" className="btn btn-light">Explore quality standards <ArrowRight size={16}/></Link></div><div className="quality-stamp"><div><ShieldCheck size={34}/><b>DOCUMENTATION<br/>FIRST</b><small>TRANSPARENCY BY DESIGN</small></div></div></div></section>
    <section className="section about-preview"><div className="container two-col"><div className="lab-image"><img src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=85" alt="Scientific laboratory glassware"/><div className="image-caption">A commitment to scientific integrity</div></div><div><div className="eyebrow">WHO WE ARE</div><h2>Research deserves<br/><em>clear information.</em></h2><p>Validated Peptides is being built around a simple principle: meaningful research starts with transparent information. Our platform prioritizes documentation, traceability and responsible communication.</p><Link to="/about" className="text-link">Learn about us <ArrowRight size={16}/></Link></div></div></section>
    <section className="cta-section"><div className="container cta-inner"><div><div className="eyebrow light-eyebrow">HAVE A QUESTION?</div><h2>Let's talk <em>science.</em></h2><p>Reach out for information about the platform, documentation or general enquiries.</p></div><Link to="/contact" className="btn btn-primary">Contact our team <ArrowRight size={16}/></Link></div></section>
  </>
}

function Shop() {
  const [query, setQuery] = useState('')
  const shown = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
  return <main className="page"><div className="page-hero"><div className="container"><div className="eyebrow">PRODUCT DIRECTORY</div><h1>Research <em>catalog.</em></h1><p>Explore current catalog listings and review product documentation.</p></div></div><div className="container page-content"><div className="catalog-tools"><span>{shown.length} catalog listings</span><label className="searchbox"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search catalog"/></label></div><div className="product-grid">{shown.map(p=><ProductCard key={p.id} product={p}/>)}</div><div className="notice"><ShieldCheck size={18}/><span>Catalog information is illustrative until actual inventory, legal authorization and supporting records are verified.</span></div></div></main>
}

function ProductDetail({ add }: { add: (p: Product) => void }) {
  const { slug } = useParams()
  const p = products.find(x=>x.slug===slug)
  if (!p) return <main className="page container page-content"><h1>Listing not found</h1><Link to="/shop" className="text-link">Back to catalog</Link></main>
  return <main className="page"><div className="container detail-layout"><div className="detail-image"><img src={p.image} alt={p.name}/></div><div className="detail-copy"><div className="eyebrow">{p.category}</div><h1>{p.name}</h1><p>{p.description}</p><div className="detail-spec"><div><small>PRICE</small><b>{money(p.price)}</b></div><div><small>DOCUMENTATION</small><b>{p.availability}</b></div><div><small>BATCH RECORD</small><b>Not yet supplied</b></div></div><div className="notice"><ShieldCheck size={18}/><span>This listing is not available for purchase. Product authorization and supporting documentation must be verified before transactions can be enabled.</span></div><button className="btn btn-disabled" disabled>Purchasing unavailable</button><Link to="/shop" className="text-link">← Back to catalog</Link></div></div></main>
}

function Cart({ cart, update, remove }: { cart: CartLine[]; update: (id:string,n:number)=>void; remove:(id:string)=>void }) {
  return <main className="page"><div className="container page-content"><div className="eyebrow">YOUR SELECTION</div><h1>Shopping <em>cart.</em></h1>{cart.length===0?<div className="empty-state"><ShoppingBag size={36}/><h3>Your cart is empty</h3><p>Browse the catalog to explore current listings.</p><Link className="btn btn-primary" to="/shop">Explore catalog</Link></div>:<div className="cart-layout"><div>{cart.map(line=><div className="cart-row" key={line.product.id}><img src={line.product.image}/><div className="cart-row-info"><b>{line.product.name}</b><small>{money(line.product.price)}</small><span className="muted small">Not purchasable until listing verification is complete</span></div><div className="qty"><button onClick={()=>update(line.product.id,Math.max(1,line.quantity-1))}><Minus size={14}/></button><b>{line.quantity}</b><button onClick={()=>update(line.product.id,line.quantity+1)}><Plus size={14}/></button></div><button className="icon-button" onClick={()=>remove(line.product.id)} aria-label="Remove"><Trash2 size={17}/></button></div>)}</div><aside className="cart-summary"><h3>Order summary</h3><p className="muted small">Purchasing is currently disabled while product authorization and documentation are reviewed.</p><div className="summary-total"><span>Items</span><b>{cart.reduce((a,b)=>a+b.quantity,0)}</b></div><button className="btn btn-disabled full" disabled>Checkout unavailable</button></aside></div>}</div></main>
}

function InfoPage({ type }: { type: 'about'|'quality'|'contact' }) {
  const content = {
    about: { eyebrow:'OUR PURPOSE', title:<>Built on <em>integrity.</em></>, desc:'Validated Peptides is a documentation-first research information platform. We believe responsible communication, traceable records and transparency are essential foundations for scientific trust.' },
    quality: { eyebrow:'QUALITY & DOCUMENTATION', title:<>Evidence over <em>assumptions.</em></>, desc:'Quality claims should be supported by records that can be reviewed. Our quality framework is designed around clear batch identification, analytical documentation and transparent communication.' },
    contact: { eyebrow:'GET IN TOUCH', title:<>Start a <em>conversation.</em></>, desc:'Have a question about the platform, documentation or general enquiries? Send us a message.' },
  }[type]
  const [sent,setSent]=useState(false)
  return <main className="page"><div className="page-hero"><div className="container"><div className="eyebrow">{content.eyebrow}</div><h1>{content.title}</h1><p>{content.desc}</p></div></div><div className="container page-content info-content">{type==='quality'?<div className="info-cards"><div><Microscope/><h3>Analytical records</h3><p>Testing information should identify the method, laboratory and relevant report.</p></div><div><Package/><h3>Batch traceability</h3><p>Batch identifiers should connect listings to their underlying documentation.</p></div><div><ShieldCheck/><h3>Evidence-led claims</h3><p>Purity and quality statements should only appear when supported by verifiable results.</p></div></div>:type==='about'?<div className="prose"><h2>Our commitment</h2><p>We aim to make product information clearer and more accountable. That means separating verified facts from unverified claims and making documentation central to the experience.</p><p>We do not claim certifications, laboratory partnerships or regulatory approvals without evidence.</p></div>:<form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true)}}>{sent?<div className="notice"><BadgeCheck/> Message form submitted in demo mode. Connect a backend email service to receive enquiries.</div>:<><label>Your name<input required placeholder="Full name"/></label><label>Email address<input required type="email" placeholder="you@example.com"/></label><label>How can we help?<textarea required rows={5} placeholder="Write your message..."/></label><button className="btn btn-primary">Send enquiry <ArrowRight size={16}/></button></>}</form>}<div className="notice"><ShieldCheck size={18}/><span>All product listings and claims remain subject to independent verification and applicable regulatory requirements.</span></div></div></main>
}

function Admin() {
  const [email,setEmail]=useState('chargepointplus@gmail.com')
  const [password,setPassword]=useState('')
  const [message,setMessage]=useState('')
  const [busy,setBusy]=useState(false)
  const [session,setSession]=useState(false)
  async function signIn(e:FormEvent) {
    e.preventDefault(); setMessage('')
    if (!supabase) { setMessage('Supabase is not configured. Add your project URL and anon key to .env.local.'); return }
    setBusy(true)
    const {error}=await supabase.auth.signInWithPassword({email,password})
    setBusy(false)
    if(error) setMessage(error.message); else setSession(true)
  }
  async function signOut(){await supabase?.auth.signOut();setSession(false)}
  if(session) return <main className="page"><div className="container admin-shell"><div className="admin-top"><div><div className="eyebrow">CONTROL CENTER</div><h1>Admin <em>overview.</em></h1></div><button className="btn btn-outline-dark" onClick={signOut}><LogOut size={16}/> Sign out</button></div><div className="notice"><BadgeCheck/> You are signed in. Connect the database schema and admin policies to activate live management.</div><div className="admin-cards"><div><ClipboardList/><small>TOTAL ORDERS</small><b>—</b></div><div><Package/><small>CATALOG ITEMS</small><b>6</b></div><div><Settings/><small>STORE SETTINGS</small><b>Setup required</b></div></div></div></main>
  return <main className="page admin-page"><div className="admin-login"><div className="admin-lock"><LockKeyhole size={25}/></div><div className="eyebrow">RESTRICTED ACCESS</div><h1>Administrator <em>sign in.</em></h1><p>Sign in with your authorized Validated Peptides administrator account.</p><form onSubmit={signIn}><label>Administrator email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Your secure password"/></label>{message&&<div className="form-error">{message}</div>}<button className="btn btn-primary full" disabled={busy}>{busy?'Signing in...':'Sign in securely'} <ArrowRight size={16}/></button></form><small className="muted">Administrator accounts must be provisioned securely by the project owner.</small></div></main>
}

export default function App() {
  const [cart,setCart]=useState<CartLine[]>([])
  const count=cart.reduce((a,b)=>a+b.quantity,0)
  const add=(p:Product)=>setCart(old=>old.some(x=>x.product.id===p.id)?old.map(x=>x.product.id===p.id?{...x,quantity:x.quantity+1}:x):[...old,{product:p,quantity:1}])
  const update=(id:string,n:number)=>setCart(old=>old.map(x=>x.product.id===id?{...x,quantity:n}:x))
  const remove=(id:string)=>setCart(old=>old.filter(x=>x.product.id!==id))
  return <><Header count={count}/><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/products/:slug" element={<ProductDetail add={add}/>}/><Route path="/cart" element={<Cart cart={cart} update={update} remove={remove}/>}/><Route path="/about" element={<InfoPage type="about"/>}/><Route path="/quality" element={<InfoPage type="quality"/>}/><Route path="/contact" element={<InfoPage type="contact"/>}/><Route path="/admin/*" element={<Admin/>}/><Route path="*" element={<main className="container page-content"><h1>Page not found</h1><Link to="/">Return home</Link></main>}/></Routes><Footer/></>
}
