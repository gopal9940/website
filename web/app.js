import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,        // Next.js: process.env.NEXT_PUBLIC_SUPABASE_URL
  import.meta.env.VITE_SUPABASE_ANON_KEY    // Next.js: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)// ===== Product catalog (single source of truth) =====
import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

export default function Posts() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    // initial load
    supabase.from('posts').select('*').order('created_at', { ascending: false })
      .then(({ data }) => setPosts(data || []))

    // realtime subscription
    const channel = supabase
      .channel('posts-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' },
        (payload) => {
          if (payload.eventType === 'INSERT') setPosts(p => [payload.new, ...p])
          if (payload.eventType === 'UPDATE') setPosts(p => p.map(x => x.id === payload.new.id ? payload.new : x))
          if (payload.eventType === 'DELETE') setPosts(p => p.filter(x => x.id !== payload.old.id))
        })
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [])

  return posts.map(p => <h2 key={p.id}>{p.title}</h2>)
}
const CATALOG = [
  { id:"rtx-4070", name:"NVIDIA GeForce RTX 4070 12GB", brand:"GIGABYTE", cat:"Graphics Cards", price:52990, was:59990, img:"images/placeholder.svg", stockQty:14, rating:4.6, reviewCount:128, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"12GB GDDR6X graphics card built for 1440p and entry 4K gaming with DLSS 3 support." },
  { id:"rtx-4060ti", name:"NVIDIA GeForce RTX 4060 Ti 8GB", brand:"ASUS", cat:"Graphics Cards", price:38990, was:42990, img:"images/placeholder.svg", stockQty:22, rating:4.4, reviewCount:96, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Efficient 1440p performer with 8GB GDDR6 and dual-fan cooling." },
  { id:"ryzen-7800x3d", name:"AMD Ryzen 7 7800X3D", brand:"AMD", cat:"Processors", price:34990, was:38990, img:"images/placeholder.svg", stockQty:31, rating:4.8, reviewCount:214, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"8-core gaming-first CPU with 3D V-Cache for class-leading frame rates." },
  { id:"intel-i5-14600k", name:"Intel Core i5-14600K", brand:"Intel", cat:"Processors", price:27990, was:31990, img:"images/placeholder.svg", stockQty:4, rating:4.5, reviewCount:167, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"14-core hybrid processor balancing single-thread speed with multitasking headroom." },
  { id:"gigabyte-b650", name:"GIGABYTE B650 AORUS Elite AX", brand:"GIGABYTE", cat:"Motherboards", price:16990, was:19990, img:"images/placeholder.svg", stockQty:19, rating:4.3, reviewCount:58, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"AM5 ATX board with WiFi 6E, PCIe 4.0, and robust VRM for Ryzen builds." },
  { id:"corsair-32gb", name:"Corsair Vengeance 32GB DDR5-6000", brand:"Corsair", cat:"Memory", price:9490, was:11990, img:"images/placeholder.svg", stockQty:47, rating:4.7, reviewCount:301, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Dual-channel 2x16GB kit tuned for AMD EXPO and Intel XMP 3.0." },
  { id:"wd-2tb-nvme", name:"WD Black SN850X 2TB NVMe Gen4", brand:"Western Digital", cat:"Storage", price:14990, was:17990, img:"images/placeholder.svg", stockQty:26, rating:4.8, reviewCount:189, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Up to 7300MB/s reads — built for large game libraries and creative workloads." },
  { id:"corsair-rm850", name:"Corsair RM850x 850W 80+ Gold", brand:"Corsair", cat:"Power Supplies", price:10990, was:12990, img:"images/placeholder.svg", stockQty:0, rating:4.6, reviewCount:74, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Fully modular, zero-RPM fan mode, 10-year warranty." },
  { id:"lianli-o11", name:"Lian Li O11 Dynamic EVO", brand:"Lian Li", cat:"Cases", price:13990, was:15990, img:"images/placeholder.svg", stockQty:3, rating:4.7, reviewCount:112, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Dual-chamber ATX case with excellent airflow and cable management." },
  { id:"logitech-g502", name:"Logitech G502 Hero Wireless", brand:"Logitech", cat:"Gaming Gear", price:6990, was:8490, img:"images/placeholder.svg", stockQty:38, rating:4.5, reviewCount:245, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"25K DPI wireless gaming mouse with 11 programmable buttons." },
  { id:"keychron-k8", name:"Keychron K8 Pro Mechanical Keyboard", brand:"Keychron", cat:"Peripherals", price:8990, was:9990, img:"images/placeholder.svg", stockQty:17, rating:4.4, reviewCount:88, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Hot-swappable TKL board with QMK/VIA support and wireless connectivity." },
  { id:"prebuilt-vortex", name:"Vortex Gaming Rig — RTX 4070 / R7 7800X3D", brand:"R. K. Computers", cat:"Pre-Built PCs", price:139990, was:154990, img:"images/placeholder.svg", stockQty:6, rating:4.9, reviewCount:41, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Ready-to-ship 1440p gaming system, 240Hz ready, 2-year warranty." },
  { id:"corsair-h100i", name:"Corsair iCUE H100i RGB 240mm AIO Cooler", brand:"Corsair", cat:"Cooling", price:12990, was:14990, img:"images/placeholder.svg", stockQty:21, rating:4.6, reviewCount:97, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"240mm liquid cooler with addressable RGB and near-silent pump noise under load." },
  { id:"deepcool-ak620", name:"Deepcool AK620 Dual-Tower Air Cooler", brand:"Deepcool", cat:"Cooling", price:5490, was:6490, img:"images/placeholder.svg", stockQty:4, rating:4.7, reviewCount:63, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Dual-tower air cooler that rivals AIO performance without the pump or tubing." },
  { id:"asus-vg27aq", name:"ASUS TUF Gaming VG27AQ 27\" QHD 165Hz", brand:"ASUS", cat:"Monitors", price:27990, was:32990, img:"images/placeholder.svg", stockQty:9, rating:4.5, reviewCount:134, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"27-inch QHD IPS panel with 165Hz refresh and G-Sync compatibility for smooth, sharp competitive play." },
  { id:"lg-24gn650", name:"LG UltraGear 24GN650 24\" FHD 144Hz", brand:"LG", cat:"Monitors", price:14990, was:17990, img:"images/placeholder.svg", stockQty:16, rating:4.4, reviewCount:201, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Budget-friendly 144Hz 1ms monitor that's an easy first upgrade from 60Hz." },
  { id:"tg-kryonaut", name:"Thermal Grizzly Kryonaut Thermal Paste 1g", brand:"Thermal Grizzly", cat:"Accessories", price:990, was:1290, img:"images/placeholder.svg", stockQty:54, rating:4.8, reviewCount:412, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"High-performance non-conductive thermal compound for CPU and GPU repastes." },
  { id:"logitech-c920", name:"Logitech C920 HD Pro Webcam", brand:"Logitech", cat:"Accessories", price:6490, was:7990, img:"images/placeholder.svg", stockQty:12, rating:4.5, reviewCount:178, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"1080p autofocus webcam with stereo mics — a reliable step up for calls and streaming." },
  { id:"asus-b760f", name:"ASUS ROG Strix B760-F Gaming WiFi", brand:"ASUS", cat:"Motherboards", price:18990, was:21990, img:"images/placeholder.svg", stockQty:11, rating:4.5, reviewCount:72, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"LGA1700 ATX board with WiFi 6E and PCIe 5.0 — the Intel counterpart to our AM5 board." },
  { id:"msi-a750gf", name:"MSI MPG A750GF 750W 80+ Gold", brand:"MSI", cat:"Power Supplies", price:8990, was:10490, img:"images/placeholder.svg", stockQty:18, rating:4.4, reviewCount:55, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Fully modular 750W Gold-rated supply with flat cables and a 10-year warranty." },
  { id:"nzxt-h5flow", name:"NZXT H5 Flow Mid-Tower Case", brand:"NZXT", cat:"Cases", price:7990, was:8990, img:"images/placeholder.svg", stockQty:24, rating:4.6, reviewCount:149, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"High-airflow mid-tower with a clean interior and tool-free panels — a more affordable alternative to the O11." },
  { id:"kingston-16gb", name:"Kingston Fury Beast 16GB DDR5-5600", brand:"Kingston", cat:"Memory", price:4990, was:5990, img:"images/placeholder.svg", stockQty:33, rating:4.5, reviewCount:167, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"2x8GB budget-friendly kit for builds that don't need 32GB on day one." },
  { id:"logitech-m185", name:"Logitech M185 Wireless Mouse", brand:"Logitech", cat:"Peripherals", price:726, was:1195, img:"images/placeholder.svg", stockQty:48, rating:4.3, reviewCount:526, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Compact 2.4GHz wireless mouse with a plug-and-play nano receiver — a simple, reliable everyday mouse." },
  { id:"logitech-g305", name:"Logitech G305 Lightspeed Wireless Gaming Mouse", brand:"Logitech", cat:"Gaming Gear", price:2699, was:3795, img:"images/placeholder.svg", stockQty:27, rating:4.6, reviewCount:318, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Lightweight wireless gaming mouse with a 12,000 DPI sensor and up to 250 hours on a single battery." },
  { id:"logitech-mx-anywhere-3s", name:"Logitech MX Anywhere 3S Compact Wireless Mouse", brand:"Logitech", cat:"Peripherals", price:6490, was:9225, img:"images/placeholder.svg", stockQty:14, rating:4.7, reviewCount:142, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Travel-friendly mouse with fast scrolling and precise tracking on nearly any surface, including glass." },
  { id:"logitech-mx-master-3s", name:"Logitech MX Master 3S Wireless Performance Mouse", brand:"Logitech", cat:"Peripherals", price:9785, was:12495, img:"images/placeholder.svg", stockQty:5, rating:4.8, reviewCount:267, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Ergonomic 8K DPI mouse with near-silent clicks and a magnetic scroll wheel, built for all-day productivity." },
  { id:"logitech-g-pro-x-superlight-2", name:"Logitech G PRO X SUPERLIGHT 2 Wireless Gaming Mouse", brand:"Logitech", cat:"Gaming Gear", price:12695, was:17995, img:"images/placeholder.svg", stockQty:8, rating:4.9, reviewCount:89, gallery:["images/placeholder.svg","images/placeholder.svg","images/placeholder.svg"], desc:"Sub-60g esports mouse with a 44K DPI sensor and USB-C fast charging, built for competitive play." }
];

// PC Builder catalog — grouped by step (socket/watts power draw used for real compatibility checks)
const BUILDER_PARTS = {
  cpu: [
    { id:"cpu-i3-12100f", name:"Intel Core i3-12100F", meta:"4C/8T · LGA1700", price:8490, socket:"LGA1700", watts:58, img:"images/placeholder.svg" },
    { id:"cpu-r5-7600", name:"AMD Ryzen 5 7600", meta:"6C/12T · AM5", price:17990, socket:"AM5", watts:88, img:"images/placeholder.svg" },
    { id:"cpu-i5-14600k", name:"Intel Core i5-14600K", meta:"14C/20T · LGA1700", price:27990, socket:"LGA1700", watts:181, img:"images/placeholder.svg" },
    { id:"cpu-7800x3d", name:"AMD Ryzen 7 7800X3D", meta:"8C/16T · AM5", price:34990, socket:"AM5", watts:120, img:"images/placeholder.svg" },
    { id:"cpu-i7-14700k", name:"Intel Core i7-14700K", meta:"20C/28T · LGA1700", price:38990, socket:"LGA1700", watts:253, img:"images/placeholder.svg" },
    { id:"cpu-7950x", name:"AMD Ryzen 9 7950X", meta:"16C/32T · AM5", price:52990, socket:"AM5", watts:230, img:"images/placeholder.svg" }
  ],
  motherboard: [
    { id:"mb-b760m", name:"MSI PRO B760M-E DDR5", meta:"LGA1700 · mATX", price:11490, socket:"LGA1700", form:"mATX", img:"images/placeholder.svg" },
    { id:"mb-b650m", name:"ASRock B650M Pro RS", meta:"AM5 · mATX", price:11990, socket:"AM5", form:"mATX", img:"images/placeholder.svg" },
    { id:"mb-z790", name:"ASUS Prime Z790-P", meta:"LGA1700 · ATX", price:15990, socket:"LGA1700", form:"ATX", img:"images/placeholder.svg" },
    { id:"mb-b650-aorus", name:"GIGABYTE B650 AORUS Elite AX", meta:"AM5 · ATX · WiFi 6E", price:16990, socket:"AM5", form:"ATX", img:"images/placeholder.svg" },
    { id:"mb-b760f", name:"ASUS ROG Strix B760-F Gaming WiFi", meta:"LGA1700 · ATX · WiFi 6E", price:18990, socket:"LGA1700", form:"ATX", img:"images/placeholder.svg" },
    { id:"mb-x670e", name:"MSI MAG X670E Tomahawk WiFi", meta:"AM5 · ATX · PCIe 5.0", price:29990, socket:"AM5", form:"ATX", img:"images/placeholder.svg" }
  ],
  cooler: [
    { id:"cool-ak400", name:"Deepcool AK400 Air Cooler", meta:"Single tower · handles up to ~220W", price:2490, maxTdp:220, img:"images/placeholder.svg" },
    { id:"cool-ak620", name:"Deepcool AK620 Dual-Tower Air Cooler", meta:"Dual tower · handles up to ~260W", price:5490, maxTdp:260, img:"images/placeholder.svg" },
    { id:"cool-h100i", name:"Corsair iCUE H100i RGB 240mm AIO", meta:"240mm liquid · handles up to ~300W", price:12990, maxTdp:300, img:"images/placeholder.svg" }
  ],
  ram: [
    { id:"ram-16-5600", name:"Kingston Fury Beast 16GB DDR5-5600", meta:"2x8GB", price:4990, img:"images/placeholder.svg" },
    { id:"ram-32-6000", name:"Corsair Vengeance 32GB DDR5-6000", meta:"2x16GB", price:9490, img:"images/placeholder.svg" },
    { id:"ram-32-6400", name:"G.Skill Trident Z5 RGB 32GB DDR5-6400", meta:"2x16GB", price:11990, img:"images/placeholder.svg" },
    { id:"ram-64-6000", name:"Corsair Vengeance 64GB DDR5-6000", meta:"2x32GB", price:19490, img:"images/placeholder.svg" }
  ],
  gpu: [
    { id:"gpu-3050", name:"NVIDIA GeForce RTX 3050 6GB", meta:"ASUS Dual · entry 1080p", price:19990, watts:70, img:"images/placeholder.svg" },
    { id:"gpu-7600", name:"AMD Radeon RX 7600 8GB", meta:"Sapphire Pulse · 1080p", price:26990, watts:165, img:"images/placeholder.svg" },
    { id:"gpu-4060", name:"NVIDIA GeForce RTX 4060 8GB", meta:"MSI Ventus · 1080p/1440p", price:29990, watts:115, img:"images/placeholder.svg" },
    { id:"gpu-4060ti", name:"NVIDIA GeForce RTX 4060 Ti 8GB", meta:"ASUS Dual", price:38990, watts:160, img:"images/placeholder.svg" },
    { id:"gpu-7800xt", name:"AMD Radeon RX 7800 XT 16GB", meta:"Sapphire Pulse", price:44990, watts:263, img:"images/placeholder.svg" },
    { id:"gpu-4070", name:"NVIDIA GeForce RTX 4070 12GB", meta:"GIGABYTE Windforce", price:52990, watts:200, img:"images/placeholder.svg" },
    { id:"gpu-4070s", name:"NVIDIA GeForce RTX 4070 SUPER 12GB", meta:"Zotac Twin Edge", price:58990, watts:220, img:"images/placeholder.svg" },
    { id:"gpu-4080s", name:"NVIDIA GeForce RTX 4080 SUPER 16GB", meta:"ASUS TUF · 4K-class", price:102990, watts:320, img:"images/placeholder.svg" }
  ],
  storage: [
    { id:"sto-500", name:"Crucial P3 500GB NVMe Gen3", meta:"3500MB/s", price:3290, img:"images/placeholder.svg" },
    { id:"sto-1tb", name:"Samsung 980 Pro 1TB NVMe Gen4", meta:"7000MB/s", price:8490, img:"images/placeholder.svg" },
    { id:"sto-2tb", name:"WD Black SN850X 2TB NVMe Gen4", meta:"7300MB/s", price:14990, img:"images/placeholder.svg" },
    { id:"sto-990-2tb", name:"Samsung 990 Pro 2TB NVMe Gen4", meta:"7450MB/s", price:17990, img:"images/placeholder.svg" }
  ],
  case_: [
    { id:"case-q300l", name:"Cooler Master MasterBox Q300L", meta:"Compact · fits mATX boards only", price:4490, fits:["mATX"], img:"images/placeholder.svg" },
    { id:"case-nzxt", name:"NZXT H5 Flow", meta:"Mid-tower · fits ATX & mATX", price:7990, fits:["ATX","mATX"], img:"images/placeholder.svg" },
    { id:"case-4000d", name:"Corsair 4000D Airflow", meta:"Mid-tower · fits ATX & mATX", price:8990, fits:["ATX","mATX"], img:"images/placeholder.svg" },
    { id:"case-o11", name:"Lian Li O11 Dynamic EVO", meta:"Dual-chamber · fits ATX & mATX", price:13990, fits:["ATX","mATX"], img:"images/placeholder.svg" }
  ],
  psu: [
    { id:"psu-550", name:"Cooler Master MWE 550 Bronze V2", meta:"550W · 80+ Bronze", price:3990, wattage:550, img:"images/placeholder.svg" },
    { id:"psu-650", name:"Corsair RM650x 650W Gold", meta:"Fully modular", price:8490, wattage:650, img:"images/placeholder.svg" },
    { id:"psu-750", name:"MSI MPG A750GF 750W Gold", meta:"Fully modular", price:8990, wattage:750, img:"images/placeholder.svg" },
    { id:"psu-850", name:"Corsair RM850x 850W Gold", meta:"Fully modular", price:10990, wattage:850, img:"images/placeholder.svg" },
    { id:"psu-1000", name:"Corsair RM1000x 1000W Gold", meta:"Fully modular", price:16990, wattage:1000, img:"images/placeholder.svg" }
  ]
};
const BUILDER_STEPS = [
  { key:"cpu", label:"Processor" },
  { key:"motherboard", label:"Motherboard" },
  { key:"cooler", label:"CPU Cooler" },
  { key:"ram", label:"Memory" },
  { key:"gpu", label:"Graphics Card" },
  { key:"storage", label:"Storage" },
  { key:"case_", label:"Case" },
  { key:"psu", label:"Power Supply" }
];

const esc = s => String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ALIAS = {'psu-850':'corsair-rm850','psu-750':'msi-a750gf','gpu-4070':'rtx-4070','gpu-4060ti':'rtx-4060ti','cpu-7800x3d':'ryzen-7800x3d','cpu-i5-14600k':'intel-i5-14600k','mb-b650-aorus':'gigabyte-b650','mb-b760f':'asus-b760f','ram-32-6000':'corsair-32gb','ram-16-5600':'kingston-16gb','sto-2tb':'wd-2tb-nvme','case-o11':'lianli-o11','case-nzxt':'nzxt-h5flow','cool-h100i':'corsair-h100i','cool-ak620':'deepcool-ak620'};
const catalogFor = id => CATALOG.find(x=>x.id===(ALIAS[id]||id));
const money = n => '₹' + n.toLocaleString('en-IN');

// ===== Toast notifications =====
function showToast(message, type){
  const container = document.getElementById('toastContainer');
  if(!container){ return; }
  const toast = document.createElement('div');
  toast.className = 'toast' + (type==='error' ? ' toast-error' : '');
  toast.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${type==='error' ? '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>' : '<path d="M20 6L9 17l-5-5"/>'}</svg><span>${message}</span>`;
  container.appendChild(toast);
  requestAnimationFrame(()=> toast.classList.add('show'));
  setTimeout(()=>{
    toast.classList.remove('show');
    setTimeout(()=> toast.remove(), 220);
  }, 2400);
}

// ===== Cart (localStorage) =====
const Cart = {
  KEY:'rk_cart',
  get(){ let a=[]; try{ a=JSON.parse(localStorage.getItem(this.KEY)) || []; }catch(e){}
    return a.filter(i=>{ const c=catalogFor(i.id); return !(c && c.stockQty<=0); }).map(i=>{ const c=catalogFor(i.id), b=c||builderPart(i.id); if(b) i.price=b.price; if(c) i.qty=Math.min(i.qty,c.stockQty); return i; }); },
  set(items){ try{ localStorage.setItem(this.KEY, JSON.stringify(items)); }catch(e){} },
  add(p){
    const items = this.get();
    const existing = items.find(i=>i.id===p.id);
    if(existing){ existing.qty += 1; } else { items.push({...p, qty:1}); }
    this.set(items); this.updateBadge();
  },
  removeById(id){ this.set(this.get().filter(i=>i.id!==id)); this.updateBadge(); },
  updateQty(id, qty){ const items=this.get(); const it=items.find(i=>i.id===id); if(it) it.qty=Math.max(1,qty); this.set(items); },
  count(){ return this.get().reduce((n,i)=>n+i.qty,0); },
  clear(){ this.set([]); this.updateBadge(); },
  updateBadge(){
    document.querySelectorAll('.cart-count').forEach(el=>{
      const c = this.count();
      el.textContent = c; el.style.display = c>0 ? 'flex':'none';
    });
  }
};

// ===== Wishlist =====
const Wishlist = {
  KEY:'rk_wishlist',
  get(){ try{ return JSON.parse(localStorage.getItem(this.KEY)) || []; }catch(e){ return []; } },
  set(ids){ try{ localStorage.setItem(this.KEY, JSON.stringify(ids)); }catch(e){} },
  has(id){ return this.get().includes(id); },
  toggle(id){ let ids=this.get(); ids = ids.includes(id) ? ids.filter(x=>x!==id) : [...ids, id]; this.set(ids); this.updateBadge(); },
  updateBadge(){
    document.querySelectorAll('.wish-count').forEach(el=>{
      const c = this.get().length;
      el.textContent = c; el.style.display = c>0 ? 'flex':'none';
    });
  }
};

// ===== Auth (simulated — no real backend) =====
const Auth = {
  KEY:'rk_auth',
  get(){ try{ return JSON.parse(localStorage.getItem(this.KEY)); }catch(e){ return null; } },
  login(name, email){ try{ localStorage.setItem(this.KEY, JSON.stringify({name, email})); }catch(e){} },
  logout(){ try{ localStorage.removeItem(this.KEY); }catch(e){} },
  isLoggedIn(){ return !!this.get(); }
};

// ===== Saved shipping address =====
const Address = {
  KEY:'rk_address',
  get(){ try{ return JSON.parse(localStorage.getItem(this.KEY)); }catch(e){ return null; } },
  save(addr){ try{ localStorage.setItem(this.KEY, JSON.stringify(addr)); }catch(e){} }
};

// ===== Order history =====
const Orders = {
  KEY:'rk_orders',
  all(){ try{ return JSON.parse(localStorage.getItem(this.KEY)) || []; }catch(e){ return []; } },
  add(order){
    const list = this.all();
    list.unshift(order);
    try{ localStorage.setItem(this.KEY, JSON.stringify(list)); }catch(e){}
  },
  find(number){ return this.all().find(o=>o.number.toLowerCase()===String(number).trim().toLowerCase()); }
};

// ===== Compare (up to 3 products) =====
const Compare = {
  KEY:'rk_compare',
  MAX:3,
  get(){ try{ return JSON.parse(localStorage.getItem(this.KEY)) || []; }catch(e){ return []; } },
  set(ids){ try{ localStorage.setItem(this.KEY, JSON.stringify(ids)); }catch(e){} },
  has(id){ return this.get().includes(id); },
  toggle(id){
    let ids = this.get();
    if(ids.includes(id)){ ids = ids.filter(x=>x!==id); }
    else{
      if(ids.length >= this.MAX) ids.shift();
      ids.push(id);
    }
    this.set(ids);
    this.updateBar();
    return ids;
  },
  // Products in the order they were added (not catalog order)
  items(){ return this.get().map(id=>CATALOG.find(p=>p.id===id)).filter(Boolean); },
  updateBar(){
    const bar = document.getElementById('compareBar');
    if(!bar) return;
    const items = this.items();
    // The compare page already shows the selection, so keep the bar out of the way there
    if(items.length === 0 || document.getElementById('compareRoot')){ bar.classList.remove('open'); return; }
    bar.innerHTML = `
      <div class="compare-bar-items">
        ${items.map(p=>`<div class="compare-chip">${p.name}<span data-compare-remove="${p.id}">&times;</span></div>`).join('')}
      </div>
      <div class="compare-bar-actions">
        <a href="compare.html" class="btn btn-primary btn-sm">Compare (${items.length})</a>
        <button class="btn btn-dark btn-sm" id="compareClearAll">Clear</button>
      </div>`;
    bar.classList.add('open');
    bar.querySelectorAll('[data-compare-remove]').forEach(el=>{
      el.addEventListener('click', ()=>{ Compare.toggle(el.dataset.compareRemove); syncCompareToggles(); });
    });
    document.getElementById('compareClearAll')?.addEventListener('click', ()=>{ Compare.set([]); Compare.updateBar(); syncCompareToggles(); });
  }
};
function syncCompareToggles(){
  document.querySelectorAll('[data-compare]').forEach(btn=>{
    btn.classList.toggle('active', Compare.has(btn.dataset.compare));
  });
}

// ===== Out-of-stock notify requests =====
const NotifyRequests = {
  KEY:'rk_notify_requests',
  add(productId, email){
    let list = [];
    try{ list = JSON.parse(localStorage.getItem(this.KEY)) || []; }catch(e){}
    list.push({ productId, email, date:new Date().toISOString() });
    try{ localStorage.setItem(this.KEY, JSON.stringify(list)); }catch(e){}
  }
};

// ===== Newsletter subscriptions =====
const Newsletter = {
  KEY:'rk_newsletter',
  all(){ try{ return JSON.parse(localStorage.getItem(this.KEY)) || []; }catch(e){ return []; } },
  has(email){ return this.all().includes(email.toLowerCase()); },
  add(email){
    const list = this.all();
    const lower = email.toLowerCase();
    if(!list.includes(lower)) list.push(lower);
    try{ localStorage.setItem(this.KEY, JSON.stringify(list)); }catch(e){}
  }
};
function initNewsletter(){
  const form = document.getElementById('newsletterForm');
  if(!form) return;
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const input = document.getElementById('newsletterEmail');
    const email = input.value.trim();
    if(!email || !email.includes('@')){ input.focus(); return; }
    if(Newsletter.has(email)){
      showToast("You're already subscribed!");
    } else {
      Newsletter.add(email);
      showToast('Subscribed — watch your inbox for deals!');
    }
    input.value = '';
  });
}

// ===== Recently viewed =====
const RecentlyViewed = {
  KEY:'rk_recently_viewed',
  MAX:8,
  get(){ try{ return JSON.parse(localStorage.getItem(this.KEY)) || []; }catch(e){ return []; } },
  record(id){
    let ids = this.get().filter(x=>x!==id);
    ids.unshift(id);
    ids = ids.slice(0, this.MAX);
    try{ localStorage.setItem(this.KEY, JSON.stringify(ids)); }catch(e){}
  }
};

// ===== Stock helpers =====
function stockInfo(qty){
  if(qty <= 0) return { label:'Out of Stock', cls:'out-of-stock', canBuy:false };
  if(qty <= 5) return { label:`Only ${qty} left`, cls:'low-stock', canBuy:true };
  return { label:'In Stock', cls:'in-stock', canBuy:true };
}

// ===== Ratings =====
function starsHTML(rating){
  const full = Math.round(rating);
  let out = '';
  for(let i=1;i<=5;i++){ out += `<svg viewBox="0 0 24 24" fill="${i<=full?'currentColor':'none'}" stroke="currentColor" stroke-width="1.6"><path d="M12 2l3 6.5 7 .9-5.1 4.9 1.3 7-6.2-3.4-6.2 3.4 1.3-7L2 9.4l7-.9z"/></svg>`; }
  return out;
}

// ===== Reviews (generated from a small pool so every product has a few) =====
const REVIEW_POOL = [
  { name:"Arjun R.", text:"Exactly as described, arrived well packaged and worked right out of the box." },
  { name:"Meera S.", text:"Great value for the price. Would buy from R. K. Computers again." },
  { name:"Karthik V.", text:"Performance matches the listing. Delivery was faster than expected." },
  { name:"Divya N.", text:"Solid build quality. Had a small doubt and support responded quickly." },
  { name:"Rahul P.", text:"Does exactly what I needed for my build. No complaints so far." },
  { name:"Sneha K.", text:"Genuine product with proper invoice. Packaging could be a bit sturdier." }
];
function getReviews(product){
  const seed = product.id.length + product.reviewCount;
  const picks = [REVIEW_POOL[seed % 6], REVIEW_POOL[(seed+2) % 6], REVIEW_POOL[(seed+4) % 6]];
  return picks.map((r,i)=>({ ...r, rating: Math.max(3, Math.min(5, Math.round(product.rating) - (i===2?1:0))) }));
}


// ===== Build guides (original content) =====
const GUIDES = [
  {
    slug:"choosing-a-gpu",
    title:"How to Choose a Graphics Card Without Overspending",
    excerpt:"A practical way to match a GPU to your monitor and budget instead of chasing the biggest number on the box.",
    readTime:"5 min read",
    img:"images/placeholder.svg",
    body:[
      "The most common mistake in a first build is buying more graphics card than the rest of the system can use. Start with your monitor, not the GPU: a 1080p 60Hz display simply can't show the difference between a mid-range card and a flagship one, so that budget is better spent on a faster CPU or more storage.",
      "As a rough guide, a card in the RTX 4060 Ti class is a comfortable match for 1080p high-refresh or entry 1440p gaming. Stepping up to an RTX 4070-class card makes sense once you're gaming at 1440p on a 144Hz+ panel, or doing GPU-accelerated creative work. Reserve the top-tier cards for 4K or competitive esports at very high frame rates.",
      "Two more things to check before buying: your power supply's headroom (leave at least 20% above the card's rated draw), and physical clearance in your case — the longer triple-fan cards can be over 30cm and won't fit every mid-tower."
    ]
  },
  {
    slug:"am5-vs-lga1700",
    title:"AM5 vs LGA1700: Which Platform Should You Build On?",
    excerpt:"The socket you pick now decides how easily you can upgrade later. Here's the trade-off in plain terms.",
    readTime:"4 min read",
    img:"images/placeholder.svg",
    body:[
      "AMD's AM5 socket is the newer, longer-lived platform — AMD has committed to supporting it through multiple CPU generations, so a B650 board bought today should accept several years of upgrades without a full rebuild.",
      "Intel's LGA1700 platform, used by the 12th–14th Gen Core processors, tends to offer strong single-thread performance and often lands a little cheaper at the same tier, but the socket is closer to the end of its life, so a future CPU upgrade is more likely to mean a new motherboard too.",
      "If you rebuild every few years anyway, LGA1700 can still be the cheaper route \u2014 compare current prices first. If you'd rather upgrade just the CPU down the line and keep everything else, AM5 is the safer long-term bet."
    ]
  },
  {
    slug:"psu-wattage-guide",
    title:"How Much Power Supply Do You Actually Need?",
    excerpt:"A simple way to estimate your system's power draw so you don't under- or over-buy your PSU.",
    readTime:"3 min read",
    img:"images/placeholder.svg",
    body:[
      "Add up the TDP of your CPU and GPU — those two components dominate total system draw. A typical mid-range build (like a Ryzen 7 7800X3D paired with an RTX 4070) draws around 320W under load from those two parts alone.",
      "Add roughly 75–100W for the motherboard, RAM, storage, and fans, then add 20% headroom so the PSU isn't running near its maximum continuously — that's both more efficient and quieter. For the example above, that works out to roughly (120 + 200 + 75) × 1.2 ≈ 475W, so a quality 550–650W unit is a comfortable, futureproof choice.",
      "Our PC Builder tool calculates this automatically as you pick parts and will flag it if your selected power supply falls short."
    ]
  }
];
function renderGuideList(){
  const root = document.getElementById('guideListRoot');
  if(!root) return;
  root.innerHTML = GUIDES.map(g=>`
    <a href="guide.html?slug=${g.slug}" class="guide-card">
      <div class="guide-card-media"><img src="${g.img}" alt="${g.title}"></div>
      <div class="guide-card-body">
        <div class="guide-card-time">${g.readTime}</div>
        <div class="guide-card-title">${g.title}</div>
        <p class="guide-card-excerpt">${g.excerpt}</p>
      </div>
    </a>`).join('');
}
function renderGuideDetail(){
  const root = document.getElementById('guideDetailRoot');
  if(!root) return;
  const slug = new URLSearchParams(location.search).get('slug');
  const g = GUIDES.find(x=>x.slug===slug) || GUIDES[0];
  document.title = g.title + ' — R. K. Computers Guides';
  const crumbCurrent = document.querySelector('.crumb-path b');
  if(crumbCurrent) crumbCurrent.textContent = g.title;
  root.innerHTML = `
    <div class="guide-hero"><img src="${g.img}" alt="${g.title}"></div>
    <div class="guide-time">${g.readTime}</div>
    <h1 class="guide-title">${g.title}</h1>
    ${g.body.map(p=>`<p class="guide-para">${p}</p>`).join('')}
    <div class="guide-cta card">
      <div>
        <div style="font-weight:700; font-size:14.5px; margin-bottom:4px;">Ready to build?</div>
        <div style="font-size:12.5px; color:var(--muted);">Use our PC Builder to pick compatible parts with live pricing.</div>
      </div>
      <a href="pc-builder.html" class="btn btn-primary">Start Building</a>
    </div>`;
  const others = GUIDES.filter(x=>x.slug!==g.slug);
  const moreRoot = document.getElementById('moreGuides');
  if(moreRoot){
    moreRoot.innerHTML = others.map(o=>`
      <a href="guide.html?slug=${o.slug}" class="guide-card">
        <div class="guide-card-media"><img src="${o.img}" alt="${o.title}"></div>
        <div class="guide-card-body"><div class="guide-card-time">${o.readTime}</div><div class="guide-card-title">${o.title}</div></div>
      </a>`).join('');
  }
}


function productCardHTML(p){
  const discount = Math.round((1 - p.price/p.was)*100);
  const wished = Wishlist.has(p.id) ? 'active' : '';
  const compared = Compare.has(p.id) ? 'active' : '';
  const stock = stockInfo(p.stockQty);
  return `<div class="product-card" data-product-id="${p.id}" data-category="${p.cat}" data-brand="${p.brand}" data-price="${p.price}" data-name="${esc(p.name)}" data-rating="${p.rating}" data-newest="${CATALOG.findIndex(x=>x.id===p.id)}">
    <div class="product-media">
      <span class="discount-badge">-${discount}%</span>
      ${stock.cls!=='in-stock' ? `<span class="stock-flag ${stock.cls}">${stock.label}</span>` : ''}
      <div class="wish-toggle ${wished}" data-wish="${p.id}" role="button" aria-label="${wished?'Remove from':'Add to'} wishlist" tabindex="0"><svg viewBox="0 0 24 24" fill="${wished?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.6z"/></svg></div>
      <a href="product.html?id=${p.id}"><img src="${p.img}" alt="${esc(p.name)}" loading="lazy"></a>
    </div>
    <div class="product-body">
      <div class="product-brand">${p.brand}</div>
      <a href="product.html?id=${p.id}" style="color:inherit;"><div class="product-name">${p.name}</div></a>
      
      <div class="price-row"><span class="price-now">${money(p.price)}</span><span class="price-was">${money(p.was)}</span></div>
      <div class="product-foot">
        ${stock.canBuy ? `
        <div class="mini-qty" data-card-qty-box="${p.id}">
          <button type="button" data-dir="-1" aria-label="Decrease quantity">&minus;</button>
          <span>1</span>
          <button type="button" data-dir="1" aria-label="Increase quantity">+</button>
        </div>
        <button class="add-btn" data-add-to-cart data-id="${p.id}" data-name="${esc(p.name)}" data-price="${p.price}" data-img="${p.img}" data-qty="1" aria-label="Add ${esc(p.name)} to cart">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 2-1.6L22 7H6"/><circle cx="9" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></svg>
          Add
        </button>` : `
        <div class="notify-row" data-notify-box="${p.id}">
          <input type="email" class="f-control" placeholder="Email for restock alert" aria-label="Email for restock alert">
          <button class="btn btn-dark btn-sm" data-notify-submit="${p.id}">Notify Me</button>
        </div>`}
        <div class="compare-toggle ${compared}" data-compare="${p.id}" title="Compare" role="button" aria-label="${compared?'Remove from':'Add to'} compare" tabindex="0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3v18M15 3v18M3 9h6M15 9h6M3 15h6M15 15h6"/></svg>
        </div>
      </div>
    </div>
  </div>`;
}

function renderGrid(containerId, items){
  const el = document.getElementById(containerId);
  if(!el) return;
  el.innerHTML = items.map(productCardHTML).join('');
}

// ===== Search =====
function initSearch(){
  const input = document.getElementById('siteSearch');
  const dropdown = document.getElementById('searchResults');
  if(!input || !dropdown) return;
  const params = new URLSearchParams(location.search);
  if(params.get('q')) input.value = params.get('q');

  const render = (term)=>{
    if(!term){ dropdown.classList.remove('open'); dropdown.innerHTML=''; return; }
    const t = term.toLowerCase();
    const matches = CATALOG.filter(p => p.name.toLowerCase().includes(t) || p.cat.toLowerCase().includes(t) || p.brand.toLowerCase().includes(t)).slice(0,5);
    const guideMatches = GUIDES.filter(g => g.title.toLowerCase().includes(t) || g.excerpt.toLowerCase().includes(t)).slice(0,2);
    const productHTML = matches.map(p=>`
      <a class="search-result" href="product.html?id=${p.id}">
        <img src="${p.img}" alt="${esc(p.name)}"><span class="sr-name">${p.name}</span><span class="sr-price">${money(p.price)}</span>
      </a>`).join('');
    const guideHTML = guideMatches.map(g=>`
      <a class="search-result" href="guide.html?slug=${g.slug}">
        <img src="${g.img}" alt="${g.title}"><span class="sr-tag">Guide</span><span class="sr-name">${g.title}</span>
      </a>`).join('');
    dropdown.innerHTML = (matches.length || guideMatches.length ? productHTML + guideHTML : `<div class="search-empty">No results for "${esc(term)}"</div>`)
      + `<div class="search-viewall" data-viewall="${esc(term)}">View all results for "${term}"</div>`;
    dropdown.classList.add('open');
  };
  input.addEventListener('input', ()=>render(input.value.trim()));
  input.addEventListener('focus', ()=>{ if(input.value.trim()) render(input.value.trim()); });
  input.addEventListener('keydown', e=>{ if(e.key==='Enter' && input.value.trim()) location.href='shop.html?q='+encodeURIComponent(input.value.trim()); });
  dropdown.addEventListener('click', e=>{
    const v = e.target.closest('[data-viewall]');
    if(v) location.href='shop.html?q='+encodeURIComponent(v.dataset.viewall);
  });
  document.addEventListener('click', e=>{ if(!e.target.closest('.header-search')) dropdown.classList.remove('open'); });

  // Mobile drawer search: simple Enter-to-navigate (no live dropdown needed in the drawer)
  const mobileInput = document.getElementById('siteSearchMobile');
  if(mobileInput){
    if(params.get('q')) mobileInput.value = params.get('q');
    mobileInput.addEventListener('keydown', e=>{
      if(e.key==='Enter' && mobileInput.value.trim()) location.href='shop.html?q='+encodeURIComponent(mobileInput.value.trim());
    });
  }
}

// ===== Filtering + sorting (shop page) =====
// Display order for the shop's category filter (any category not listed here is appended automatically)
const CATEGORY_ORDER = ['Processors','Graphics Cards','Motherboards','Memory','Storage','Power Supplies','Cases','Cooling','Monitors','Gaming Gear','Peripherals','Accessories','Pre-Built PCs'];

function initFiltering(){
  const grid = document.getElementById('shopGrid');
  const cards = () => document.querySelectorAll('[data-product-id]');
  if(cards().length===0) return;
  const state = { categories:new Set(), brands:new Set(), maxPrice:Infinity, sort:'popularity' };
  const params = new URLSearchParams(location.search);
  const q = (params.get('q')||'').toLowerCase();

  const searchHeading = document.getElementById('searchHeading');
  if(q && searchHeading){
    searchHeading.style.display = 'flex';
    searchHeading.querySelector('[data-search-term]').textContent = params.get('q');
  }

  const applySort = ()=>{
    if(!grid) return;
    const list = Array.from(cards());
    list.sort((a,b)=>{
      if(state.sort==='price-asc') return parseFloat(a.dataset.price) - parseFloat(b.dataset.price);
      if(state.sort==='price-desc') return parseFloat(b.dataset.price) - parseFloat(a.dataset.price);
      if(state.sort==='newest') return parseFloat(b.dataset.newest) - parseFloat(a.dataset.newest);
      return parseFloat(a.dataset.newest) - parseFloat(b.dataset.newest); // featured
    });
    list.forEach(el=>grid.appendChild(el));
  };

  const PAGE_SIZE = 15;
  let page = 1;
  const renderPager = pages=>{
    if(!grid) return;
    let pg = document.getElementById('shopPager');
    if(!pg){ pg = document.createElement('div'); pg.className = 'pager'; pg.id = 'shopPager'; grid.insertAdjacentElement('afterend', pg); }
    if(pages <= 1){ pg.style.display = 'none'; return; }
    pg.style.display = '';
    const off = 'style="opacity:.4; pointer-events:none;"';
    let h = `<a href="#" data-pg="${page-1}" aria-label="Previous page" ${page===1?off:''}>&laquo;</a>`;
    for(let i=1;i<=pages;i++) h += `<a href="#" data-pg="${i}" class="${i===page?'active':''}" ${i===page?'aria-current="page"':''}>${i}</a>`;
    h += `<a href="#" data-pg="${page+1}" aria-label="Next page" ${page===pages?off:''}>&raquo;</a>`;
    pg.innerHTML = h;
    pg.querySelectorAll('[data-pg]').forEach(a=>a.addEventListener('click', e=>{
      e.preventDefault();
      page = parseInt(a.dataset.pg, 10);
      apply(true);
      grid.scrollIntoView({ behavior:'smooth', block:'start' });
    }));
  };
  const apply = (keepPage)=>{
    if(keepPage !== true) page = 1;
    let visible = 0;
    const matched = [];
    cards().forEach(card=>{
      const cat = card.dataset.category, price = parseFloat(card.dataset.price), brand = card.dataset.brand, name=(card.dataset.name||'').toLowerCase();
      let show = true;
      if(state.categories.size && !state.categories.has(cat)) show=false;
      if(price > state.maxPrice) show=false;
      if(state.brands.size && !state.brands.has(brand)) show=false;
      if(q && !(name+' '+brand.toLowerCase()+' '+cat.toLowerCase()).includes(q)) show=false;
      if(show) matched.push(card);
    });
    visible = matched.length;
    const pages = Math.max(1, Math.ceil(visible / PAGE_SIZE));
    page = Math.min(page, pages);
    cards().forEach(c=>{ c.style.display = 'none'; });
    matched.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE).forEach(c=>{ c.style.display = ''; });
    renderPager(pages);
    const empty = document.getElementById('filterEmpty');
    if(empty) empty.style.display = visible===0 ? 'block':'none';
    const countEl = document.getElementById('resultCount');
    if(countEl) countEl.textContent = Math.max(0, Math.min(PAGE_SIZE, visible - (page-1)*PAGE_SIZE));
    const totalEl = document.getElementById('totalCount');
    if(totalEl) totalEl.textContent = visible;
  };

  document.getElementById('sortSelect')?.addEventListener('change', (e)=>{
    state.sort = e.target.value;
    applySort();
    apply();
  });

  // ---- Category + brand filters: multi-select checkboxes, generated from the catalog ----
  const counts = {};
  CATALOG.forEach(p=>{ counts[p.cat] = (counts[p.cat]||0) + 1; });
  const ordered = [...CATEGORY_ORDER.filter(c=>counts[c]), ...Object.keys(counts).filter(c=>!CATEGORY_ORDER.includes(c))];
  const brandCounts = {};
  CATALOG.forEach(p=>{ brandCounts[p.brand] = (brandCounts[p.brand]||0) + 1; });
  const brandsOrdered = Object.keys(brandCounts).sort((a,b)=> a.localeCompare(b, undefined, { sensitivity:'base' }));

  const boxRow = (attrs, label, count)=>
    `<li><label class="f-check cat-check"><input type="checkbox" ${attrs}><span class="cat-name">${label}</span><span class="filter-count">${count}</span></label></li>`;
  const catList = document.getElementById('categoryFilterList');
  if(catList){
    catList.innerHTML = boxRow('id="catAll" checked', 'All Categories', CATALOG.length) +
      ordered.map(c=> boxRow(`data-filter-category="${c}"`, c, counts[c])).join('');
  }
  const brandList = document.getElementById('brandFilterList');
  if(brandList){
    brandList.innerHTML = boxRow('id="brandAll" checked', 'All Brands', CATALOG.length) +
      brandsOrdered.map(b=> boxRow(`data-filter-brand="${b}"`, b, brandCounts[b])).join('');
  }
  const catBoxes = ()=> Array.from(document.querySelectorAll('[data-filter-category]'));
  const brandBoxes = ()=> Array.from(document.querySelectorAll('[data-filter-brand]'));
  const catAll = document.getElementById('catAll');
  const brandAll = document.getElementById('brandAll');
  const clearCats = document.getElementById('clearCategories');
  const clearBrands = document.getElementById('clearBrands');

  const updateHeading = ()=>{
    const sel = ordered.filter(c=>state.categories.has(c));
    const brandSel = brandsOrdered.filter(b=>state.brands.has(b));
    const titleEl = document.getElementById('shopTitle');
    const subEl = document.getElementById('shopTitleSub');
    let sub = sel.length===0 ? 'Every product across the catalog.' : sel.length===1 ? `Browsing ${sel[0]}` : sel.join(' · ');
    if(brandSel.length) sub = (sel.length ? sub + ' — ' : '') + `Brand: ${brandSel.join(', ')}`;
    if(titleEl) titleEl.textContent = sel.length===0 ? 'Shop All Products' : sel.length===1 ? sel[0] : `${sel.length} categories`;
    if(subEl) subEl.textContent = sub;
    if(catAll) catAll.checked = sel.length===0;
    if(brandAll) brandAll.checked = brandSel.length===0;
    if(clearCats) clearCats.style.display = sel.length ? '' : 'none';
    if(clearBrands) clearBrands.style.display = brandSel.length ? '' : 'none';
  };
  const syncUrl = ()=>{
    try{
      const u = new URL(location.href);
      const put = (key, set, order)=>{
        if(set.size) u.searchParams.set(key, order.filter(x=>set.has(x)).join(','));
        else u.searchParams.delete(key);
      };
      put('cat', state.categories, ordered);
      put('brand', state.brands, brandsOrdered);
      history.replaceState(null, '', u);
    }catch(e){ /* e.g. file:// pages can't rewrite their URL; the filters still work */ }
  };
  const selectionChanged = ()=>{ updateHeading(); syncUrl(); apply(); };

  // Wire one multi-select group (categories or brands)
  const wireGroup = (boxes, set, datasetKey, allBox, clearLink)=>{
    const clearAll = ()=>{
      set.clear();
      boxes().forEach(b=> b.checked = false);
      selectionChanged();
    };
    boxes().forEach(box=>{
      box.addEventListener('change', ()=>{
        if(box.checked) set.add(box.dataset[datasetKey]);
        else set.delete(box.dataset[datasetKey]);
        selectionChanged();
      });
    });
    allBox?.addEventListener('change', clearAll);
    clearLink?.addEventListener('click', e=>{ e.preventDefault(); clearAll(); });
  };
  wireGroup(catBoxes, state.categories, 'filterCategory', catAll, clearCats);
  wireGroup(brandBoxes, state.brands, 'filterBrand', brandAll, clearBrands);

  // Pre-select from ?cat= and ?brand= (one or several, comma-separated), e.g. shop.html?cat=Monitors&brand=LG,ASUS
  const fromParam = (key, valid)=> params.getAll(key).flatMap(v=>v.split(',')).map(s=>s.trim()).filter(x=>valid[x]);
  fromParam('cat', counts).forEach(c=>{
    state.categories.add(c);
    const box = document.querySelector(`[data-filter-category="${c}"]`);
    if(box) box.checked = true;
  });
  fromParam('brand', brandCounts).forEach(br=>{
    state.brands.add(br);
    const box = document.querySelector(`[data-filter-brand="${br}"]`);
    if(box) box.checked = true;
  });
  updateHeading();

  document.querySelectorAll('[data-filter-price]').forEach(el=>{
    el.addEventListener('input', ()=>{
      state.maxPrice = parseFloat(el.value);
      const label = document.querySelector('[data-price-label]');
      if(label) label.textContent = money(0) + ' — ' + money(el.value);
      apply();
    });
  });
  applySort();
  apply();
}

// ===== Product details hydration =====
function initProductDetails(){
  const titleEl = document.querySelector('.pd-title');
  if(!titleEl) return;
  const id = new URLSearchParams(location.search).get('id');
  const p = CATALOG.find(x=>x.id===id);
  if(!p){ const m=document.querySelector('main'); if(m) m.innerHTML='<div class="wrap section"><div class="card" style="text-align:center;padding:60px 20px;"><h2>Product not found</h2><p style="color:var(--muted);margin:10px 0 20px;">This product doesn\'t exist or was removed.</p><a href="shop.html" class="btn btn-primary">Browse Products</a></div></div>'; return; }
  const stock = stockInfo(p.stockQty);
  const gallery = (p.gallery && p.gallery.length) ? p.gallery : [p.img, p.img, p.img];

  document.querySelector('.pd-brand').textContent = p.brand;
  const meta=document.querySelector('.pd-meta'); if(meta&&meta.firstChild) meta.firstChild.textContent='SKU: RK-'+String(CATALOG.indexOf(p)+101).padStart(5,'0')+' \u00b7 ';
  const pc=document.getElementById('pdCat'); if(pc) pc.textContent=p.cat;
  titleEl.textContent = p.name;
  document.querySelector('.pd-price').textContent = money(p.price);
  document.querySelector('.pd-price-was').textContent = money(p.was);
  document.querySelector('.pd-desc').textContent = p.desc;
  document.querySelector('.pd-gallery-main img').src = gallery[0];
  document.querySelector('.pd-gallery-main img').alt = p.name;
  document.querySelectorAll('.pd-thumb').forEach((thumb, i)=>{
    const img = thumb.querySelector('img');
    img.src = gallery[i % gallery.length];
    img.alt = p.name + ' view ' + (i+1);
    thumb.setAttribute('aria-label', 'Show image ' + (i+1) + ' of ' + p.name);
  });
  const crumbCurrent = document.querySelector('.crumb-path b');
  if(crumbCurrent) crumbCurrent.textContent = p.name;
  document.title = p.name + ' — R. K. Computers';

  const stockBadge = document.querySelector('.pd-stock');
  if(stockBadge){ stockBadge.textContent = stock.label; stockBadge.className = 'badge pd-stock ' + stock.cls; }

  const ratingEl = null;
  if(ratingEl){ ratingEl.innerHTML = `<span class="stars-sm">${starsHTML(p.rating)}</span><span>${p.rating} &middot; ${p.reviewCount} reviews</span>`; }

  const addBtn = document.querySelector('[data-add-to-cart-main]');
  const notifyBox = document.getElementById('mainNotifyBox');
  if(addBtn){
    addBtn.dataset.id=p.id; addBtn.dataset.name=p.name; addBtn.dataset.price=p.price; addBtn.dataset.img=p.img;
    addBtn.setAttribute('aria-label', 'Add ' + p.name + ' to cart');
    if(!stock.canBuy){
      addBtn.style.display = 'none';
      const qtyBoxEl = document.querySelector('.qty-box');
      if(qtyBoxEl) qtyBoxEl.style.display = 'none';
      if(notifyBox){
        notifyBox.style.display = 'flex';
        notifyBox.dataset.productId = p.id;
      }
    }
  }
  const qtyBox = document.querySelector('.qty-box');
  if(qtyBox && stock.canBuy && p.stockQty < 99){ qtyBox.dataset.maxQty = p.stockQty; }

  const wishBtn = document.querySelector('[data-wish-main]');
  if(wishBtn){
    wishBtn.dataset.wish = p.id;
    wishBtn.setAttribute('aria-label', (Wishlist.has(p.id)?'Remove from':'Add to') + ' wishlist');
    if(Wishlist.has(p.id)) wishBtn.classList.add('active');
  }
  const compareBtn = document.querySelector('[data-compare-main]');
  if(compareBtn){
    compareBtn.dataset.compare = p.id;
    compareBtn.setAttribute('aria-label', (Compare.has(p.id)?'Remove from':'Add to') + ' compare');
    if(Compare.has(p.id)) compareBtn.classList.add('active');
    compareBtn.addEventListener('click', ()=>{
      const wasIn = Compare.has(p.id);
      Compare.toggle(p.id);
      compareBtn.classList.toggle('active');
      syncCompareToggles();
      showToast(wasIn ? 'Removed from compare' : `Added to compare (${Compare.get().length}/${Compare.MAX})`);
    });
  }

  initEMI(p.price);
  renderReviews(p);

  renderGrid('relatedProducts', CATALOG.filter(x=>x.cat===p.cat && x.id!==p.id).slice(0,4).length ? CATALOG.filter(x=>x.cat===p.cat && x.id!==p.id).slice(0,4) : CATALOG.filter(x=>x.id!==p.id).slice(0,4));
  bindProductGridEvents(document.getElementById('relatedProducts'));

  // Recently viewed
  RecentlyViewed.record(p.id);
  const rvIds = RecentlyViewed.get().filter(x=>x!==p.id).slice(0,4);
  const rvSection = document.getElementById('recentlyViewedSection');
  if(rvIds.length){
    renderGrid('recentlyViewedRoot', CATALOG.filter(x=>rvIds.includes(x.id)));
    bindProductGridEvents(document.getElementById('recentlyViewedRoot'));
    if(rvSection) rvSection.style.display = 'block';
  } else if(rvSection){
    rvSection.style.display = 'none';
  }
}

// ===== EMI calculator =====
function initEMI(price){
  const select = document.getElementById('emiTenure');
  const out = document.getElementById('emiAmount');
  if(!select || !out) return;
  const render = ()=>{
    const months = parseInt(select.value, 10);
    out.textContent = money(Math.ceil(price / months)) + ' / month';
  };
  select.addEventListener('change', render);
  render();
}

// ===== Reviews =====
function userReviewsKey(id){ return 'rk_reviews_' + id; }
function getUserReviews(id){
  try{ return JSON.parse(localStorage.getItem(userReviewsKey(id))) || []; }catch(e){ return []; }
}
function addUserReview(id, review){
  const list = getUserReviews(id);
  list.unshift(review);
  try{ localStorage.setItem(userReviewsKey(id), JSON.stringify(list)); }catch(e){}
}
function renderReviews(product){
  const root = document.getElementById('reviewsRoot');
  if(!root) return;
  const seeded = [];
  const userAdded = getUserReviews(product.id);
  const all = [...userAdded, ...seeded];
  const avg = all.length ? (all.reduce((s,r)=>s+r.rating,0) / all.length).toFixed(1) : '0.0';

  root.innerHTML = `
    <div class="review-summary">
      <div class="review-avg"><div class="review-avg-num">${avg}</div><div class="stars-sm">${starsHTML(parseFloat(avg))}</div><div class="review-avg-count">${all.length} reviews</div></div>
      <button class="btn btn-outline" id="writeReviewBtn">Write a Review</button>
    </div>
    <div class="review-form" id="reviewForm" style="display:none;">
      <div class="f-row">
        <div class="f-group"><label class="f-label">Your Name</label><input class="f-control" id="rvName" placeholder="Your name"></div>
        <div class="f-group"><label class="f-label">Rating</label>
          <select class="f-control" id="rvRating"><option value="5">5 &ndash; Excellent</option><option value="4">4 &ndash; Good</option><option value="3">3 &ndash; Average</option><option value="2">2 &ndash; Poor</option><option value="1">1 &ndash; Bad</option></select>
        </div>
      </div>
      <div class="f-group"><label class="f-label">Your Review</label><textarea class="f-control" id="rvText" placeholder="Share your experience with this product"></textarea></div>
      <button class="btn btn-primary" id="submitReviewBtn">Submit Review</button>
    </div>
    <div class="review-list">
      ${all.length?'':'<p class="review-text">No reviews yet &mdash; be the first to review this product.</p>'}${all.map(r=>`
        <div class="review-card">
          <div class="review-card-head">
            <div class="review-avatar">${(r.name||'?').charAt(0)}</div>
            <div><div class="review-name">${esc(r.name)}</div><div class="stars-sm">${starsHTML(r.rating)}</div></div>
          </div>
          <p class="review-text">${esc(r.text)}</p>
        </div>`).join('')}
    </div>`;

  fixLabels();
  document.getElementById('writeReviewBtn')?.addEventListener('click', ()=>{
    document.getElementById('reviewForm').style.display = 'block';
  });
  document.getElementById('submitReviewBtn')?.addEventListener('click', ()=>{
    const name = document.getElementById('rvName').value.trim() || 'Anonymous';
    const rating = parseInt(document.getElementById('rvRating').value, 10);
    const text = document.getElementById('rvText').value.trim();
    if(!text) return;
    addUserReview(product.id, { name, rating, text });
    renderReviews(product);
  });
}

// ===== Cart page render =====
function renderCartPage(){
  const root = document.getElementById('cartRoot');
  if(!root) return;
  const items = Cart.get();
  if(items.length===0){
    root.innerHTML = `<div class="card" style="text-align:center; padding:60px 20px;">
      <div style="font-size:17px; font-weight:700; margin-bottom:8px;">Your cart is empty</div>
      <div style="font-size:13px; color:var(--muted); margin-bottom:20px;">Add some parts to get building.</div>
      <a href="shop.html" class="btn btn-primary">Browse Products</a>
    </div>`;
    return;
  }
  const subtotal = items.reduce((s,i)=>s+i.price*i.qty,0);
  const shipping = subtotal>2000 ? 0 : 249;
  const tax = Math.round(subtotal*0.18);
  const total = subtotal+shipping+tax;
  const rows = items.map(i=>`
    <tr data-id="${i.id}">
      <td><div class="cart-prod"><div class="cart-thumb"><img src="${i.img}" alt="${esc(i.name)}"></div>
        <div><div class="cart-name">${i.name}</div><div class="cart-remove" data-remove="${i.id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6"/></svg>Remove</div></div>
      </div></td>
      <td>${money(i.price)}</td>
      <td><div class="qty-box" data-qty-id="${i.id}"><button data-dir="-1">&minus;</button><span>${i.qty}</span><button data-dir="1">+</button></div></td>
      <td style="font-weight:700;">${money(i.price*i.qty)}</td>
    </tr>`).join('');

  root.innerHTML = `<div class="shop-shell" style="grid-template-columns:1fr 340px;">
    <div class="card">
      <div class="card-head"><h3>Your Cart (${items.reduce((n,i)=>n+i.qty,0)})</h3></div>
      <div style="overflow-x:auto;"><table class="cart-table"><thead><tr><th style="text-align:left; padding-bottom:10px; color:var(--muted); font-size:11.5px; text-transform:uppercase;">Product</th><th style="text-align:left; color:var(--muted); font-size:11.5px; text-transform:uppercase;">Price</th><th style="text-align:left; color:var(--muted); font-size:11.5px; text-transform:uppercase;">Qty</th><th style="text-align:left; color:var(--muted); font-size:11.5px; text-transform:uppercase;">Total</th></tr></thead><tbody>${rows}</tbody></table></div>
      <a href="shop.html" style="font-size:13px; font-weight:700; color:var(--primary-text); display:inline-block; margin-top:16px;">&larr; Continue Shopping</a>
    </div>
    <div class="card">
      <div class="card-head"><h3>Order Summary</h3></div>
      <div class="summary-row"><span>Subtotal</span><span>${money(subtotal)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping===0?'Free':money(shipping)}</span></div>
      <div class="summary-row"><span>GST (18%)</span><span>${money(tax)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${money(total)}</span></div>
      <a href="checkout.html" class="btn btn-primary btn-block" style="margin-top:14px;">Proceed to Checkout</a>
    </div>
  </div>`;

  root.querySelectorAll('[data-qty-id]').forEach(box=>{
    const id = box.dataset.qtyId;
    box.querySelectorAll('button').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const cur = Cart.get().find(i=>i.id===id);
        Cart.updateQty(id, (cur?.qty||1)+parseInt(btn.dataset.dir,10));
        Cart.updateBadge(); renderCartPage();
      });
    });
  });
  root.querySelectorAll('[data-remove]').forEach(el=>{
    el.addEventListener('click', ()=>{ Cart.removeById(el.dataset.remove); renderCartPage(); });
  });
}

// ===== Checkout page =====
function renderCheckoutPage(){
  const root = document.getElementById('checkoutRoot');
  if(!root) return;
  const items = Cart.get();
  if(items.length===0){
    root.innerHTML = `<div class="card" style="text-align:center; padding:60px 20px;">
      <div style="font-size:17px; font-weight:700; margin-bottom:8px;">Nothing to check out</div>
      <div style="font-size:13px; color:var(--muted); margin-bottom:20px;">Your cart is empty.</div>
      <a href="shop.html" class="btn btn-primary">Browse Products</a>
    </div>`;
    return;
  }
  const subtotal = items.reduce((s,i)=>s+i.price*i.qty,0);
  const shipping = subtotal>2000?0:249;
  let discount = 0;
  const rows = items.map(i=>`<div class="summary-row"><span>${i.name} &times; ${i.qty}</span><span>${money(i.price*i.qty)}</span></div>`).join('');

  const user = Auth.get();
  const savedAddr = Address.get();

  const renderTotals = ()=>{
    const taxable = subtotal - discount;
    const tax = Math.round(taxable * 0.18);
    const total = taxable + shipping + tax;
    document.getElementById('sumDiscountRow').style.display = discount>0 ? 'flex' : 'none';
    document.getElementById('sumDiscountVal').textContent = '-' + money(discount);
    document.getElementById('sumShipping').textContent = shipping===0?'Free':money(shipping);
    document.getElementById('sumTax').textContent = money(tax);
    document.getElementById('sumTotal').textContent = money(total);
    document.getElementById('placeOrderBtn').textContent = `Place Order — ${money(total)}`;
    return { tax, total };
  };

  root.innerHTML = `<div class="shop-shell" style="grid-template-columns:1fr 340px;">
    <form class="card" id="checkoutForm">
      <div class="card-head"><h3>Shipping Details</h3></div>
      <div class="f-row">
        <div class="f-group"><label class="f-label">Full Name</label><input id="coName" class="f-control" required placeholder="Your full name" value="${esc(user?.name || '')}"></div>
        <div class="f-group"><label class="f-label">Phone</label><input id="coPhone" class="f-control" required placeholder="+91 90000 00000" value="${esc(savedAddr?.phone || '')}"></div>
      </div>
      <div class="f-group"><label class="f-label">Email</label><input type="email" id="coEmail" class="f-control" required placeholder="you@example.com" value="${esc(user?.email || '')}"></div>
      <div class="f-group"><label class="f-label">Address</label><input id="coAddress" class="f-control" required placeholder="No. 838, Mount Road, Annasalai" value="${esc(savedAddr?.address || '')}"></div>
      <div class="f-row f-3">
        <div class="f-group"><label class="f-label">City</label><input id="coCity" class="f-control" required placeholder="Chennai" value="${esc(savedAddr?.city || '')}"></div>
        <div class="f-group"><label class="f-label">PIN Code</label><input id="coPin" class="f-control" required placeholder="600002" value="${esc(savedAddr?.pin || '')}"></div>
        <div class="f-group"><label class="f-label">State</label><input id="coState" class="f-control" required placeholder="Tamil Nadu" value="${esc(savedAddr?.state || '')}"></div>
      </div>
      <label class="f-check"><input type="checkbox" id="saveAddressChk" ${savedAddr?'checked':''}> Save this address for next time</label>

      <div class="card-head" style="margin-top:18px;"><h3>Coupon Code</h3></div>
      <div class="promo-row" style="display:flex; gap:10px; margin-bottom:8px;">
        <input class="f-control" id="couponInput" placeholder="Try SAVE10" style="flex:1;">
        <button type="button" class="btn btn-dark" id="couponApplyBtn">Apply</button>
      </div>
      <div id="couponMsg" style="font-size:12px; margin-bottom:14px;"></div>

      <div class="card-head"><h3>Payment</h3></div>
      <div class="f-row f-3" style="margin-bottom:14px;">
        <label class="option-card" style="justify-content:center;"><input type="radio" name="pay" id="payUpi" value="upi" checked> UPI</label>
        <label class="option-card" style="justify-content:center;"><input type="radio" name="pay" id="payCard" value="card"> Card</label>
        <label class="option-card" style="justify-content:center;"><input type="radio" name="pay" id="payCod" value="cod"> Cash on Delivery</label>
      </div>

      <div id="upiFields" class="f-group">
        <label class="f-label">UPI ID</label><input id="coUpi" class="f-control" placeholder="yourname@upi">
      </div>
      <div id="cardFields" style="display:none;">
        <div class="f-group"><label class="f-label">Card Number</label><input id="coCardNumber" class="f-control" placeholder="1234 5678 9012 3456"></div>
        <div class="f-row">
          <div class="f-group"><label class="f-label">Expiry</label><input id="coCardExpiry" class="f-control" placeholder="MM/YY"></div>
          <div class="f-group"><label class="f-label">CVV</label><input id="coCardCvv" class="f-control" placeholder="123"></div>
        </div>
      </div>
      <div id="codFields" style="display:none; font-size:12.5px; color:var(--muted); margin-bottom:14px;">
        Pay in cash when your order arrives.
      </div>

      <button type="submit" class="btn btn-primary btn-block" id="placeOrderBtn">Place Order &mdash; ${money(subtotal+shipping+Math.round(subtotal*0.18))}</button>
    </form>
    <div class="card">
      <div class="card-head"><h3>Order Summary</h3></div>
      ${rows}
      <div class="summary-row"><span>Subtotal</span><span>${money(subtotal)}</span></div>
      <div class="summary-row" id="sumDiscountRow" style="display:none; color:var(--success);"><span>Discount</span><span id="sumDiscountVal">-${money(0)}</span></div>
      <div class="summary-row"><span>Shipping</span><span id="sumShipping">${shipping===0?'Free':money(shipping)}</span></div>
      <div class="summary-row"><span>GST (18%)</span><span id="sumTax">${money(Math.round(subtotal*0.18))}</span></div>
      <div class="summary-row total"><span>Total</span><span id="sumTotal">${money(subtotal+shipping+Math.round(subtotal*0.18))}</span></div>
    </div>
  </div>`;

  // Payment method switching
  const upiFields = document.getElementById('upiFields');
  const cardFields = document.getElementById('cardFields');
  const codFields = document.getElementById('codFields');
  const syncPaymentFields = ()=>{
    upiFields.style.display = document.getElementById('payUpi').checked ? 'block' : 'none';
    cardFields.style.display = document.getElementById('payCard').checked ? 'block' : 'none';
    codFields.style.display = document.getElementById('payCod').checked ? 'block' : 'none';
  };
  document.querySelectorAll('input[name="pay"]').forEach(radio=> radio.addEventListener('change', syncPaymentFields));
  syncPaymentFields();

  // Coupon
  document.getElementById('couponApplyBtn').addEventListener('click', ()=>{
    const code = document.getElementById('couponInput').value.trim().toUpperCase();
    const msg = document.getElementById('couponMsg');
    if(code === 'SAVE10'){
      discount = Math.round(subtotal * 0.10);
      msg.style.color = 'var(--success)';
      msg.textContent = `SAVE10 applied — ${money(discount)} off`;
      showToast('Coupon applied: 10% off');
    } else if(code === ''){
      discount = 0;
      msg.textContent = '';
    } else {
      discount = 0;
      msg.style.color = 'var(--primary-dark)';
      msg.textContent = 'Invalid or expired code';
    }
    renderTotals();
  });

  Object.entries({coName:'name',coPhone:'tel',coEmail:'email',coAddress:'street-address',coCity:'address-level2',coPin:'postal-code',coState:'address-level1',coCardNumber:'cc-number',coCardExpiry:'cc-exp',coCardCvv:'cc-csc'}).forEach(([id,a])=>{ const el=document.getElementById(id); if(el) el.setAttribute('autocomplete',a); });
  ['coPhone','coPin','coCardNumber','coCardCvv'].forEach(id=>document.getElementById(id)?.setAttribute('inputmode','numeric'));
  root.querySelector('#checkoutForm').addEventListener('submit', e=>{
    e.preventDefault();
    const g=id=>document.getElementById(id).value.trim(), pm=document.querySelector('input[name="pay"]:checked')?.value; let err='';
    if(!/^[6-9]\d{9}$/.test(g('coPhone').replace(/[\s-]/g,'').replace(/^\+?91/,''))) err='Enter a valid 10-digit mobile number';
    else if(!/^\d{6}$/.test(g('coPin'))) err='PIN code must be 6 digits';
    else if(pm==='upi' && !/^[\w.-]{2,}@[a-z]{2,}$/i.test(g('coUpi'))) err='Enter a valid UPI ID';
    else if(pm==='card'){ const n=g('coCardNumber').replace(/\s/g,''); let s=0,d=false; for(let i=n.length-1;i>=0;i--){ let x=+n[i]; if(d){ x*=2; if(x>9) x-=9; } s+=x; d=!d; }
      if(!/^\d{13,19}$/.test(n)||s%10) err='Check your card number'; else if(!/^(0[1-9]|1[0-2])\/\d{2}$/.test(g('coCardExpiry'))) err='Expiry must be MM/YY'; else if(!/^\d{3,4}$/.test(g('coCardCvv'))) err='Enter a valid CVV'; }
    if(err){ showToast(err,'error'); return; }
    const { tax, total } = renderTotals();
    const name = document.getElementById('coName').value.trim() || 'Customer';
    const email = document.getElementById('coEmail').value.trim();
    const payMethod = document.querySelector('input[name="pay"]:checked')?.value || 'upi';

    if(document.getElementById('saveAddressChk').checked){
      Address.save({
        phone: document.getElementById('coPhone').value.trim(),
        address: document.getElementById('coAddress').value.trim(),
        city: document.getElementById('coCity').value.trim(),
        pin: document.getElementById('coPin').value.trim(),
        state: document.getElementById('coState').value.trim()
      });
    }

    const order = { number:'RK-'+Math.floor(10000+Math.random()*89999), date:new Date().toISOString(), items, subtotal, discount, shipping, tax, total, paymentMethod:payMethod, customerName:name, customerEmail:email };
    try{ localStorage.setItem('rk_last_order', JSON.stringify(order)); }catch(err){}
    Orders.add(order);
    if(email && !Auth.isLoggedIn()) Auth.login(name, email);
    Cart.clear();
    location.href = 'order-confirmation.html';
  });
}

// ===== Order confirmation =====
function renderOrderConfirmation(){
  const root = document.getElementById('confirmRoot');
  if(!root) return;
  let order=null;
  try{ order = JSON.parse(localStorage.getItem('rk_last_order')); }catch(e){}
  if(!order){ root.innerHTML='<div class="card" style="text-align:center;padding:60px 20px;"><div style="font-size:17px;font-weight:700;margin-bottom:8px;">No recent order found</div><a href="shop.html" class="btn btn-primary">Browse Products</a></div>'; return; }
  const dateStr = new Date(order.date).toLocaleDateString('en-IN',{year:'numeric',month:'long',day:'numeric'});
  const rows = order.items.map(i=>`<tr><td>${i.name}</td><td style="text-align:center;">${i.qty}</td><td style="text-align:right; font-weight:700;">${money(i.price*i.qty)}</td></tr>`).join('');
  root.innerHTML = `
    <div class="card" style="text-align:center; padding:50px 24px; margin-bottom:20px;">
      <div style="width:56px;height:56px;border-radius:50%; background:var(--success); color:#fff; display:flex; align-items:center; justify-content:center; margin:0 auto 18px;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:26px;height:26px;"><path d="M20 6L9 17l-5-5"/></svg>
      </div>
      <div style="font-size:20px; font-weight:700; margin-bottom:8px;">Order Confirmed!</div>
      <div style="font-size:13px; color:var(--muted);">Order #${order.number} &middot; placed ${dateStr}${order.paymentMethod ? ' &middot; ' + order.paymentMethod.toUpperCase() : ''}</div>
    </div>
    <div class="card">
      <div class="card-head"><h3>Order Summary</h3></div>
      <div style="overflow-x:auto;"><table style="width:100%; border-collapse:collapse; margin-bottom:16px;"><tbody>${rows}</tbody></table></div>
      <div class="summary-row"><span>Subtotal</span><span>${money(order.subtotal)}</span></div>
      ${order.discount ? `<div class="summary-row" style="color:var(--success);"><span>Discount</span><span>-${money(order.discount)}</span></div>` : ''}
      <div class="summary-row"><span>Shipping</span><span>${order.shipping===0?'Free':money(order.shipping)}</span></div>
      <div class="summary-row"><span>GST</span><span>${money(order.tax)}</span></div>
      <div class="summary-row total"><span>Total Paid</span><span>${money(order.total)}</span></div>
      <a href="shop.html" class="btn btn-primary btn-block" style="margin-top:16px;">Continue Shopping</a>
    </div>`;
}

// ===== Wishlist page =====
function renderWishlistPage(){
  const root = document.getElementById('wishlistRoot');
  if(!root) return;
  const ids = Wishlist.get();
  const items = CATALOG.filter(p=>ids.includes(p.id));
  if(items.length===0){
    root.innerHTML = `<div class="card" style="text-align:center; padding:60px 20px;">
      <div style="font-size:17px; font-weight:700; margin-bottom:8px;">Your wishlist is empty</div>
      <div style="font-size:13px; color:var(--muted); margin-bottom:20px;">Tap the heart on any product to save it here.</div>
      <a href="shop.html" class="btn btn-primary">Browse Products</a>
    </div>`;
    return;
  }
  root.innerHTML = `<div class="product-grid">${items.map(productCardHTML).join('')}</div>`;
  bindProductGridEvents(root);
}

// ===== Bind add-to-cart / wishlist events within a container (re-bindable after re-render) =====
// Elements that already have their handlers attached (so re-running the binder can never double up a click)
const _boundEls = new WeakSet();
function claim(el){
  if(_boundEls.has(el)) return false;
  _boundEls.add(el);
  return true;
}

function bindProductGridEvents(scope){
  const root = scope || document;

  // Mini quantity steppers on product cards
  root.querySelectorAll('[data-card-qty-box]').forEach(box=>{
    if(!claim(box)) return;
    const id = box.dataset.cardQtyBox;
    const span = box.querySelector('span');
    const addBtn = root.querySelector(`[data-add-to-cart][data-id="${id}"]`);
    box.querySelectorAll('button').forEach(btn=>{
      btn.addEventListener('click', e=>{
        e.preventDefault(); e.stopPropagation();
        let qty = parseInt(span.textContent, 10) || 1;
        qty = Math.max(1, qty + parseInt(btn.dataset.dir, 10));
        span.textContent = qty;
        if(addBtn) addBtn.dataset.qty = qty;
      });
    });
  });

  root.querySelectorAll('[data-add-to-cart]').forEach(btn=>{
    if(!claim(btn)) return;
    btn.addEventListener('click', e=>{
      e.preventDefault(); e.stopPropagation();
      const qty = parseInt(btn.dataset.qty, 10) || 1;
      for(let i=0;i<qty;i++){
        Cart.add({ id:btn.dataset.id, name:btn.dataset.name, price:parseFloat(btn.dataset.price), img:btn.dataset.img });
      }
      const original = btn.innerHTML;
      btn.innerHTML = '&#10003;';
      showToast(`${qty>1?qty+'× ':''}${btn.dataset.name} added to cart`);
      setTimeout(()=>{ btn.innerHTML = original; btn.dataset.qty = 1; const box=root.querySelector(`[data-card-qty-box="${btn.dataset.id}"] span`); if(box) box.textContent='1'; }, 1100);
    });
  });

  root.querySelectorAll('[data-wish]:not([data-wish-main])').forEach(btn=>{
    if(!claim(btn)) return;
    btn.addEventListener('click', e=>{
      e.preventDefault(); e.stopPropagation();
      Wishlist.toggle(btn.dataset.wish);
      const nowActive = btn.classList.toggle('active');
      btn.querySelector('svg')?.setAttribute('fill', nowActive ? 'currentColor' : 'none');
      btn.setAttribute('aria-label', (nowActive?'Remove from':'Add to') + ' wishlist');
      showToast(nowActive ? 'Added to wishlist' : 'Removed from wishlist');
    });
    btn.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); btn.click(); } });
  });

  root.querySelectorAll('[data-compare]:not([data-compare-main])').forEach(btn=>{
    if(!claim(btn)) return;
    btn.addEventListener('click', e=>{
      e.preventDefault(); e.stopPropagation();
      const before = Compare.get();
      const wasIn = before.includes(btn.dataset.compare);
      const after = Compare.toggle(btn.dataset.compare);
      syncCompareToggles();
      if(wasIn){
        showToast('Removed from compare');
      } else if(before.length >= Compare.MAX && after.includes(btn.dataset.compare)){
        showToast(`Compare list is limited to ${Compare.MAX} — oldest item swapped out`);
      } else {
        showToast(`Added to compare (${after.length}/${Compare.MAX})`);
      }
    });
    btn.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); btn.click(); } });
  });

  root.querySelectorAll('[data-notify-submit]').forEach(btn=>{
    if(!claim(btn)) return;
    btn.addEventListener('click', e=>{
      e.preventDefault(); e.stopPropagation();
      const id = btn.dataset.notifySubmit;
      const box = btn.closest('[data-notify-box]');
      const input = box.querySelector('input[type="email"]');
      const email = input.value.trim();
      if(!email || !email.includes('@')){ input.focus(); return; }
      NotifyRequests.add(id, email);
      box.outerHTML = `<div class="notify-confirmed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>We'll email you when it's back</div>`;
      showToast("We'll notify you when it's back in stock");
    });
  });
}

// ===== Desk setups (bundles of catalog products) =====
const DESK_SETUPS = [
  { id:"streamer", name:"Streamer Desk", use:"Streaming & content", tagline:"Look sharp on camera and keep gameplay smooth.",
    items:["lg-24gn650","logitech-c920","logitech-g305","keychron-k8"] },
  { id:"esports", name:"Competitive Esports Desk", use:"Competitive gaming", tagline:"A fast QHD panel, a featherweight mouse and tactile keys.",
    items:["asus-vg27aq","logitech-g-pro-x-superlight-2","keychron-k8"] },
  { id:"home-office", name:"Home Office Desk", use:"Work from home", tagline:"Comfortable all-day typing and clicking, with a webcam for calls.",
    items:["lg-24gn650","logitech-mx-master-3s","keychron-k8","logitech-c920"] },
  { id:"creator-desk", name:"Creator Desk", use:"Design & video editing", tagline:"A sharp QHD display with precision peripherals.",
    items:["asus-vg27aq","logitech-mx-master-3s","keychron-k8","logitech-c920"] },
  { id:"student", name:"Student Starter Desk", use:"Study & online classes", tagline:"The essentials for class and homework without overspending.",
    items:["lg-24gn650","logitech-m185","logitech-c920"] }
];
function setupItems(setup){ return setup.items.map(id=>CATALOG.find(p=>p.id===id)); }
function setupTotal(setup){ return setupItems(setup).reduce((sum,p)=>sum+p.price, 0); }

function renderSetupsPage(){
  const root = document.getElementById('setupsRoot');
  if(!root) return;
  root.innerHTML = DESK_SETUPS.map(s=>{
    const items = setupItems(s);
    const canBuy = items.every(p=>stockInfo(p.stockQty).canBuy);
    return `<div class="setup-card">
      <div class="setup-head">
        <div>
          <div class="setup-use">${s.use}</div>
          <div class="setup-name">${s.name}</div>
          <div class="setup-tagline">${s.tagline}</div>
        </div>
        <div class="setup-total"><div class="setup-total-label">${items.length} items</div><div class="setup-total-val">${money(setupTotal(s))}</div></div>
      </div>
      <div class="setup-items">
        ${items.map(p=>{
          const st = stockInfo(p.stockQty);
          return `<a class="setup-item" href="product.html?id=${p.id}">
            <img src="${p.img}" alt="${esc(p.name)}" loading="lazy">
            <div class="setup-item-info">
              <div class="setup-item-cat">${p.cat}</div>
              <div class="setup-item-name">${p.name}</div>
              ${st.cls!=='in-stock' ? `<span class="setup-stock ${st.cls}">${st.label}</span>` : ''}
            </div>
            <div class="setup-item-price">${money(p.price)}</div>
          </a>`;
        }).join('')}
      </div>
      <div class="setup-actions">
        <button type="button" class="btn btn-primary" data-add-setup="${s.id}" ${canBuy?'':'disabled'}>${canBuy ? 'Add whole setup to cart' : 'Part of this setup is out of stock'}</button>
        <a class="btn btn-outline" href="pc-builder.html#presets">Pair with a PC build &rarr;</a>
      </div>
    </div>`;
  }).join('');

  root.querySelectorAll('[data-add-setup]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const s = DESK_SETUPS.find(x=>x.id===btn.dataset.addSetup);
      setupItems(s).forEach(p=> Cart.add({ id:p.id, name:p.name, price:p.price, img:p.img }));
      showToast(`${s.name} added to cart (${s.items.length} items)`);
    });
  });
}

// ===== PC Builder =====
const BUILD_PRESETS = [
  { id:"starter-1080p", name:"Starter 1080p", use:"gaming", tagline:"Smooth 1080p gaming without overspending.",
    parts:{ cpu:"cpu-i3-12100f", motherboard:"mb-b760m", cooler:"cool-ak400", ram:"ram-16-5600", gpu:"gpu-7600", storage:"sto-500", case_:"case-q300l", psu:"psu-550" } },
  { id:"mainstream-1440p", name:"Mainstream 1440p", use:"gaming", tagline:"High-refresh 1440p on AMD's AM5 platform, with room to upgrade.",
    parts:{ cpu:"cpu-r5-7600", motherboard:"mb-b650m", cooler:"cool-ak400", ram:"ram-32-6000", gpu:"gpu-4070", storage:"sto-1tb", case_:"case-4000d", psu:"psu-650" } },
  { id:"intel-value", name:"Intel Value Gaming", use:"gaming", tagline:"A strong all-rounder on the Intel platform.",
    parts:{ cpu:"cpu-i5-14600k", motherboard:"mb-z790", cooler:"cool-ak620", ram:"ram-32-6000", gpu:"gpu-4060ti", storage:"sto-1tb", case_:"case-nzxt", psu:"psu-650" } },
  { id:"enthusiast", name:"Enthusiast High-FPS", use:"gaming", tagline:"X3D gaming CPU paired with a 4K-class graphics card.",
    parts:{ cpu:"cpu-7800x3d", motherboard:"mb-b650-aorus", cooler:"cool-h100i", ram:"ram-32-6000", gpu:"gpu-4080s", storage:"sto-2tb", case_:"case-o11", psu:"psu-750" } },
  { id:"creator", name:"Creator Workstation", use:"creator", tagline:"16 cores and 64GB of RAM for rendering, editing and compiling.",
    parts:{ cpu:"cpu-7950x", motherboard:"mb-x670e", cooler:"cool-h100i", ram:"ram-64-6000", gpu:"gpu-4070s", storage:"sto-990-2tb", case_:"case-nzxt", psu:"psu-750" } }
];

function builderPart(id){
  for(const key in BUILDER_PARTS){
    const found = BUILDER_PARTS[key].find(o=>o.id===id);
    if(found) return found;
  }
  return null;
}
function presetTotal(preset){
  return Object.values(preset.parts).reduce((sum,id)=> sum + builderPart(id).price, 0);
}

// Short warning label if an option conflicts with parts already picked
function builderFlag(stepKey, o, sel){
  { const c=catalogFor(o.id); if(c && c.stockQty<=0) return 'out of stock'; }
  const { cpu, motherboard:mobo, gpu, cooler, case_:cs, psu } = sel;
  if(stepKey==='motherboard'){
    if(cpu && o.socket !== cpu.socket) return 'socket mismatch';
    if(cs && !cs.fits.includes(o.form)) return "won't fit your case";
  }
  if(stepKey==='cpu'){
    if(mobo && o.socket !== mobo.socket) return 'socket mismatch';
    if(cooler && o.watts > cooler.maxTdp) return 'cooler too weak';
  }
  if(stepKey==='cooler' && cpu && cpu.watts > o.maxTdp) return 'too weak for your CPU';
  if(stepKey==='case_' && mobo && !o.fits.includes(mobo.form)) return "won't fit your board";
  if(stepKey==='gpu' && cpu && psu && cpu.watts + o.watts + 75 > psu.wattage) return 'needs a bigger PSU';
  if(stepKey==='psu' && cpu && gpu && o.wattage < cpu.watts + gpu.watts + 75) return 'underpowered';
  return '';
}

function initBuilder(){
  const root = document.getElementById('builderRoot');
  if(!root) return;
  const selection = {};

  const renderSteps = ()=>{
    root.innerHTML = BUILDER_STEPS.map((step, idx)=>{
      const opts = BUILDER_PARTS[step.key];
      const sel = selection[step.key];
      return `<div class="build-step ${sel?'done':''}">
        <div class="build-step-head">
          <div class="build-step-num">${sel ? '&#10003;' : idx+1}</div>
          <div class="build-step-title">${step.label}</div>
          ${sel ? `<div class="build-step-selected">${sel.name}</div>` : ''}
        </div>
        <div class="option-row">
          ${opts.map(o=>{
            const flag = builderFlag(step.key, o, selection);
            return `
            <div class="option-card ${sel?.id===o.id?'selected':''} ${flag?'mismatch':''}" data-step="${step.key}" data-opt="${o.id}">
              <img src="${o.img}" alt="${o.name}">
              <div class="option-info"><div class="option-name">${o.name}</div><div class="option-meta">${o.meta}${flag?` &middot; <span class="mismatch-tag">${flag}</span>`:''}</div></div>
              <div class="option-price">${money(o.price)}</div>
            </div>`;
          }).join('')}
        </div>
      </div>`;
    }).join('');

    root.querySelectorAll('.option-card').forEach(card=>{
      card.addEventListener('click', ()=>{
        const stepKey = card.dataset.step;
        const opt = BUILDER_PARTS[stepKey].find(o=>o.id===card.dataset.opt);
        selection[stepKey] = opt;
        renderSteps();
        renderSummary();
      });
    });
  };

  const renderSummary = ()=>{
    const summary = document.getElementById('builderSummary');
    if(!summary) return;
    const chosen = BUILDER_STEPS.filter(s=>selection[s.key]);
    const total = chosen.reduce((sum,s)=>sum+selection[s.key].price,0);
    const lines = BUILDER_STEPS.map(s=>{
      const sel = selection[s.key];
      return sel
        ? `<div class="summary-line"><span>${s.label}</span><span class="sv">${money(sel.price)}</span></div>`
        : `<div class="summary-line empty"><span>${s.label}</span><span>&mdash;</span></div>`;
    }).join('');

    // Real compatibility checks
    const issues = [];
    const { cpu, motherboard:mobo, gpu, cooler, case_:cs, psu } = selection;
    if(cpu && mobo && cpu.socket !== mobo.socket){
      issues.push(`${cpu.name} uses ${cpu.socket}, but ${mobo.name} is a ${mobo.socket} board &mdash; pick a matching motherboard.`);
    }
    if(cpu && cooler && cpu.watts > cooler.maxTdp){
      issues.push(`${cooler.name} is rated for ~${cooler.maxTdp}W, but ${cpu.name} can draw ~${cpu.watts}W &mdash; pick a stronger cooler.`);
    }
    if(mobo && cs && !cs.fits.includes(mobo.form)){
      issues.push(`${cs.name} only fits ${cs.fits.join(' / ')} boards, but ${mobo.name} is ${mobo.form} &mdash; pick a larger case.`);
    }
    let requiredWatts = null;
    if(cpu && gpu){
      requiredWatts = cpu.watts + gpu.watts + 75; // 75W baseline for storage/fans/board
      if(psu && psu.wattage < requiredWatts){
        issues.push(`Estimated system draw is ~${requiredWatts}W, but ${psu.name} only supplies ${psu.wattage}W &mdash; choose a higher-wattage unit.`);
      }
    }

    BUILDER_STEPS.forEach(s=>{ const sel=selection[s.key], c=sel&&catalogFor(sel.id); if(c&&c.stockQty<=0) issues.push(`${sel.name} is currently out of stock &mdash; pick another.`); });
    const complete = chosen.length === BUILDER_STEPS.length;
    let noteHTML;
    if(issues.length){
      noteHTML = `<div class="compat-note warn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg><ul>${issues.map(i=>`<li>${i}</li>`).join('')}</ul></div>`;
    } else if(complete){
      noteHTML = `<div class="compat-note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>All parts compatible${requiredWatts?` &mdash; est. draw ~${requiredWatts}W`:''}. Ready to build.</div>
        <button class="btn btn-primary btn-block" style="margin-top:16px;" id="builderAddCart">Add Full Build to Cart</button>`;
    } else {
      noteHTML = `<div class="compat-note neutral"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>Pick a part for every step to see your final build.</div>`;
    }
    const clearHTML = chosen.length ? `<button type="button" class="btn btn-dark btn-sm btn-block" id="builderClear" style="margin-top:12px;">Clear build</button>` : '';

    summary.innerHTML = `${lines}<div class="summary-total"><span>Total</span><span>${money(total)}</span></div>${noteHTML}${clearHTML}`;
    document.getElementById('builderAddCart')?.addEventListener('click', ()=>{
      BUILDER_STEPS.forEach(s=>{
        const sel = selection[s.key];
        Cart.add({ id:sel.id, name:sel.name, price:sel.price, img:sel.img });
      });
      location.href = 'cart.html';
    });
    document.getElementById('builderClear')?.addEventListener('click', ()=>{
      Object.keys(selection).forEach(k=> delete selection[k]);
      renderSteps();
      renderSummary();
    });
  };

  const loadPreset = (preset)=>{
    Object.keys(selection).forEach(k=> delete selection[k]);
    BUILDER_STEPS.forEach(s=>{ selection[s.key] = builderPart(preset.parts[s.key]); });
    renderSteps();
    renderSummary();
    root.scrollIntoView({ behavior:'smooth', block:'start' });
    showToast(`Loaded "${preset.name}" — tweak any part below`);
  };

  // Ready-made builds
  const presetRoot = document.getElementById('presetRoot');
  if(presetRoot){
    presetRoot.innerHTML = BUILD_PRESETS.map(pr=>{
      const pt = pr.parts;
      return `<div class="preset-card">
        <div class="preset-top"><span class="preset-tag">${pr.use==='creator'?'Creator':'Gaming'}</span><span class="preset-price">${money(presetTotal(pr))}</span></div>
        <div class="preset-name">${pr.name}</div>
        <div class="preset-tagline">${pr.tagline}</div>
        <ul class="preset-specs">
          <li>${builderPart(pt.cpu).name}</li>
          <li>${builderPart(pt.gpu).name}</li>
          <li>${builderPart(pt.ram).name}</li>
          <li>${builderPart(pt.storage).name}</li>
        </ul>
        <button type="button" class="btn btn-primary btn-block btn-sm" data-load-preset="${pr.id}">Load in builder</button>
      </div>`;
    }).join('');
    presetRoot.querySelectorAll('[data-load-preset]').forEach(btn=>{
      btn.addEventListener('click', ()=> loadPreset(BUILD_PRESETS.find(x=>x.id===btn.dataset.loadPreset)));
    });
  }

  // Build by budget and use
  const guidedRoot = document.getElementById('guidedRoot');
  if(guidedRoot){
    guidedRoot.innerHTML = `
      <div class="guided-controls">
        <div class="f-group" style="flex:2 1 260px; margin-bottom:0;">
          <label class="f-label">Your budget: <b id="guidedBudgetLabel"></b></label>
          <input type="range" id="guidedBudget" class="f-range" min="60000" max="250000" step="5000" value="120000">
        </div>
        <div class="f-group" style="flex:1 1 180px; margin-bottom:0;">
          <label class="f-label">Mainly for</label>
          <select id="guidedUse" class="f-control">
            <option value="any">Anything</option>
            <option value="gaming">Gaming</option>
            <option value="creator">Creating &amp; rendering</option>
          </select>
        </div>
      </div>
      <div id="guidedResult"></div>`;
    const budgetEl = document.getElementById('guidedBudget');
    const useEl = document.getElementById('guidedUse');
    const labelEl = document.getElementById('guidedBudgetLabel');
    const resultEl = document.getElementById('guidedResult');

    const suggest = ()=>{
      const budget = parseInt(budgetEl.value, 10);
      labelEl.textContent = money(budget);
      const pool = BUILD_PRESETS.filter(pr => useEl.value==='any' || pr.use===useEl.value);
      const affordable = pool.filter(pr => presetTotal(pr) <= budget).sort((a,b)=> presetTotal(b) - presetTotal(a));
      let best, headline, sub;
      if(affordable.length){
        best = affordable[0];
        headline = `Best match for ${money(budget)}`;
        sub = `${best.tagline} You'd have ${money(budget - presetTotal(best))} left over.`;
      } else {
        best = pool.slice().sort((a,b)=> presetTotal(a) - presetTotal(b))[0];
        headline = `Nothing fits ${money(budget)} yet`;
        sub = `The most affordable option here is ${money(presetTotal(best))} — raise your budget a little, or load it and swap in cheaper parts.`;
      }
      resultEl.innerHTML = `<div class="guided-result">
        <div>
          <div class="guided-eyebrow">${headline}</div>
          <div class="guided-name">${best.name} &mdash; ${money(presetTotal(best))}</div>
          <div class="guided-sub">${sub}</div>
        </div>
        <button type="button" class="btn btn-primary" id="guidedLoadBtn">Load this build</button>
      </div>`;
      document.getElementById('guidedLoadBtn').addEventListener('click', ()=> loadPreset(best));
    };
    budgetEl.addEventListener('input', suggest);
    useEl.addEventListener('change', suggest);
    suggest();
  }

  renderSteps();
  renderSummary();
}

// ===== Account page (login/register prompt OR profile + order history) =====
const ORDERS_PAGE = 15;
function renderAccountPage(){
  const root = document.getElementById('accountRoot');
  if(!root) return;
  const user = Auth.get();

  if(!user){
    root.innerHTML = `
      <div class="card" style="max-width:420px; margin:0 auto; text-align:center; padding:48px 28px;">
        <div style="font-size:17px; font-weight:700; margin-bottom:8px;">You're not signed in</div>
        <div style="font-size:13px; color:var(--muted); margin-bottom:24px;">Log in to view your order history and saved details.</div>
        <div style="display:flex; gap:10px;">
          <a href="login.html" class="btn btn-primary" style="flex:1;">Log In</a>
          <a href="register.html" class="btn btn-outline" style="flex:1;">Register</a>
        </div>
      </div>`;
    return;
  }

  const orders = Orders.all();
  root.innerHTML = `
    <div class="shop-shell" style="grid-template-columns:280px 1fr;">
      <div class="card" style="text-align:center;">
        <div class="account-avatar">${(user.name||'?').charAt(0).toUpperCase()}</div>
        <div style="font-weight:700; font-size:15px; margin-top:12px;">${esc(user.name)}</div>
        <div style="font-size:12.5px; color:var(--muted); margin-bottom:20px;">${esc(user.email)}</div>
        <button class="btn btn-outline btn-block" id="logoutBtn">Log Out</button>
      </div>
      <div class="card">
        <div class="card-head"><h3>Order History (${orders.length})</h3></div>
        ${orders.length === 0 ? `
          <div style="text-align:center; padding:30px; color:var(--muted); font-size:13px;">No orders yet. <a href="shop.html" style="color:var(--primary-text); font-weight:700;">Start shopping &rarr;</a></div>
        ` : orders.map((o,idx)=>`
          <div class="order-row" data-order-idx="${idx}"${idx>=ORDERS_PAGE?' style="display:none"':''}>
            <div class="order-row-head">
              <div>
                <div class="order-number">#${o.number}</div>
                <div class="order-date">${new Date(o.date).toLocaleDateString('en-IN',{year:'numeric',month:'short',day:'numeric'})} &middot; ${o.items.length} item${o.items.length>1?'s':''}</div>
              </div>
              <div style="display:flex; align-items:center; gap:10px;">
                <div class="order-total">${money(o.total)}</div>
                <svg class="order-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
              </div>
            </div>
            <div class="order-detail">
              ${o.items.map(i=>`<div class="order-item-line"><span>${i.name} &times; ${i.qty}</span><span>${money(i.price*i.qty)}</span></div>`).join('')}
              <div class="order-item-line" style="color:var(--text); font-weight:700; border-top:1px solid var(--border); padding-top:8px; margin-top:4px;"><span>Total</span><span>${money(o.total)}</span></div>
              <div class="order-detail-actions">
                <button class="btn btn-primary btn-sm" data-reorder="${idx}">Reorder</button>
                <a href="track-order.html" class="btn btn-outline btn-sm">Track Order</a>
              </div>
            </div>
          </div>`).join('')}
        ${orders.length > ORDERS_PAGE ? `<div style="text-align:center; margin-top:16px;"><div id="ordersShown" style="font-size:12.5px; color:var(--muted); margin-bottom:10px;"></div><button type="button" class="btn btn-outline" id="ordersMore">Show more</button></div>` : ''}
      </div>
    </div>`;

  const moreBtn = document.getElementById('ordersMore');
  if(moreBtn){
    let shown = ORDERS_PAGE;
    const sync = ()=>{
      root.querySelectorAll('.order-row').forEach((row,i)=>{ row.style.display = i < shown ? '' : 'none'; });
      document.getElementById('ordersShown').textContent = `Showing ${Math.min(shown, orders.length)} of ${orders.length} orders`;
      if(shown >= orders.length) moreBtn.parentElement.querySelector('#ordersMore').style.display = 'none';
    };
    moreBtn.addEventListener('click', ()=>{ shown += ORDERS_PAGE; sync(); });
    sync();
  }

  document.getElementById('logoutBtn')?.addEventListener('click', ()=>{ Auth.logout(); renderAccountPage(); });

  root.querySelectorAll('.order-row-head').forEach(head=>{
    head.addEventListener('click', ()=>{
      head.closest('.order-row').classList.toggle('open');
    });
  });
  root.querySelectorAll('[data-reorder]').forEach(btn=>{
    btn.addEventListener('click', e=>{
      e.stopPropagation();
      const order = orders[parseInt(btn.dataset.reorder, 10)];
      order.items.forEach(i=>{
        for(let n=0;n<i.qty;n++) Cart.add({ id:i.id||i.name, name:i.name, price:i.price, img:i.img||'' });
      });
      showToast(`${order.items.length} item${order.items.length>1?'s':''} added to cart`);
    });
  });
}

// ===== Login / Register forms =====
function initAuthForms(){
  const loginForm = document.getElementById('loginForm');
  loginForm?.addEventListener('submit', e=>{
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const name = email.split('@')[0].replace(/[._]/g,' ').replace(/\b\w/g, c=>c.toUpperCase()) || 'Customer';
    Auth.login(name, email);
    location.href = 'account.html';
  });
  const registerForm = document.getElementById('registerForm');
  registerForm?.addEventListener('submit', e=>{
    e.preventDefault();
    const name = document.getElementById('regName').value.trim() || 'Customer';
    const email = document.getElementById('regEmail').value.trim();
    Auth.login(name, email);
    location.href = 'account.html';
  });
}

// ===== Compare page =====
function renderComparePage(){
  const root = document.getElementById('compareRoot');
  if(!root) return;
  const items = Compare.items();
  if(items.length===0){
    root.innerHTML = `<div class="card" style="text-align:center; padding:60px 20px;">
      <div style="font-size:17px; font-weight:700; margin-bottom:8px;">Nothing to compare yet</div>
      <div style="font-size:13px; color:var(--muted); margin-bottom:20px;">Tap the compare icon on any product to add up to ${Compare.MAX} items here.</div>
      <a href="shop.html" class="btn btn-primary">Browse Products</a>
    </div>`;
    return;
  }

  const multi = items.length > 1;
  const minPrice = Math.min(...items.map(p=>p.price));
  const maxRating = Math.max(...items.map(p=>p.rating));
  const badge = (cond, text)=> (multi && cond) ? `<span class="compare-best">${text}</span>` : '';
  const sameCat = items.every(p=>p.cat===items[0].cat);

  const rows = [
    { label:'Price', get:p=>`<b>${money(p.price)}</b>${badge(p.price===minPrice, 'Lowest price')}` },
    { label:'You save', get:p=>`${money(p.was-p.price)} <span class="compare-sub">(${Math.round((1-p.price/p.was)*100)}% off ${money(p.was)})</span>` },
    { label:'Brand', get:p=>p.brand },
    { label:'Category', get:p=>p.cat },
    { label:'Availability', get:p=>{ const s = stockInfo(p.stockQty); return `<span class="compare-stock ${s.cls}">${s.label}</span>`; } },
    { label:'About', get:p=>`<span class="compare-desc">${p.desc}</span>` }
  ];

  root.innerHTML = `
    ${sameCat ? '' : `<div class="compat-note neutral" style="margin:0 0 16px;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>These products are in different categories, so some details may not be directly comparable.</div>`}
    <div class="compare-table-wrap">
      <table class="compare-table">
        <thead><tr><th></th>${items.map(p=>{
          const canBuy = stockInfo(p.stockQty).canBuy;
          return `<th><div class="compare-col-head">
            <a href="product.html?id=${p.id}"><img src="${p.img}" alt="${esc(p.name)}"></a>
            <a class="compare-col-name" href="product.html?id=${p.id}">${p.name}</a>
            <button type="button" class="btn btn-primary btn-sm" data-add-to-cart data-id="${p.id}" data-name="${esc(p.name)}" data-price="${p.price}" data-img="${p.img}" ${canBuy?'':'disabled'}>${canBuy?'Add to Cart':'Out of Stock'}</button>
            <button type="button" class="compare-remove" data-compare-drop="${p.id}">Remove</button>
          </div></th>`;
        }).join('')}</tr></thead>
        <tbody>
          ${rows.map(r=>`<tr><td class="compare-row-label">${r.label}</td>${items.map(p=>`<td>${r.get(p)}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="compare-footer">
      ${items.length < Compare.MAX ? `<a href="shop.html" class="btn btn-outline btn-sm">+ Add another product</a>` : `<span class="compare-sub">Compare list is full (${Compare.MAX} items) &mdash; remove one to add another.</span>`}
      <button type="button" class="btn btn-dark btn-sm" id="compareClearPage">Clear all</button>
    </div>`;

  bindProductGridEvents(root);
  root.querySelectorAll('[data-compare-drop]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      Compare.toggle(btn.dataset.compareDrop);
      showToast('Removed from compare');
      renderComparePage();
    });
  });
  document.getElementById('compareClearPage')?.addEventListener('click', ()=>{
    Compare.set([]);
    renderComparePage();
  });
}

// ===== Track Order =====
function initTrackOrder(){
  const form = document.getElementById('trackForm');
  if(!form) return;
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const number = document.getElementById('trackNumber').value.trim();
    const result = document.getElementById('trackResult');
    const order = Orders.find(number);
    if(!order){
      result.innerHTML = `<div class="compat-note warn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>No order found for "${number}" on this device. Orders are only visible on the browser where they were placed.</div>`;
      return;
    }
    const placed = new Date(order.date);
    const steps = ['Order Placed','Packed','Shipped','Out for Delivery','Delivered'];
    const activeStep = 0;
    result.innerHTML = `
      <div class="card" style="margin-top:20px;">
        <div class="card-head"><h3>Order #${order.number}</h3></div>
        <div style="font-size:12.5px; color:var(--muted); margin-bottom:20px;">Placed ${placed.toLocaleDateString('en-IN',{year:'numeric',month:'long',day:'numeric'})} &middot; ${money(order.total)}</div>
        <p style="font-size:12.5px;color:var(--muted);margin-bottom:14px;">Our team confirms each status change on WhatsApp.</p>
        <div class="track-timeline">
          ${steps.map((s,i)=>`<div class="track-step ${i<=activeStep?'done':''}"><div class="track-dot"></div><div class="track-label">${s}</div></div>`).join('')}
        </div>
      </div>`;
  });
}

// ===== B2B / Bulk inquiry form =====
function initB2BForm(){
  const form = document.getElementById('b2bForm');
  if(!form) return;
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const body=[...form.querySelectorAll('input,select,textarea')].map(el=>{ const l=el.closest('.f-group')?.querySelector('label')?.textContent; return l&&el.value?l+': '+el.value:''; }).filter(Boolean).join('\n');
    window.open('https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent('B2B enquiry\n'+body),'_blank','noopener');
    form.style.display = 'none';
    document.getElementById('b2bSuccess').style.display = 'block';
  });
}


// ===== WhatsApp chat widget =====
const WA_NUMBER = '919940338486'; // store's WhatsApp number in international format, no + or spaces
function initWhatsApp(){
  const toggle = document.getElementById('waToggle');
  const panel = document.getElementById('waPanel');
  const closeBtn = document.getElementById('waClose');
  const startBtn = document.getElementById('waStartBtn');
  const bodyEl = document.getElementById('waPanelBody');
  if(!toggle || !panel || !startBtn) return;

  const setMessage = ()=>{
    let message = "Hi R. K. Computers! I'd like some help.";
    const isProductPage = !!document.querySelector('.pd-title');

    if(isProductPage){
      const id = new URLSearchParams(location.search).get('id');
      const p = CATALOG.find(x=>x.id===id) || CATALOG[0];
      const stock = stockInfo(p.stockQty);
      message = [
        `Hi R. K. Computers! I have a question about this product:`,
        ``,
        `*${p.name}*`,
        `Brand: ${p.brand}`,
        `Price: ${money(p.price)}`,
        `Availability: ${stock.label}`,
        `Link: ${location.href}`,
        ``,
        `Could you help me with it?`
      ].join('\n');
      if(bodyEl) bodyEl.textContent = `Got a question about the ${p.name}? Price, stock, specs, compatibility — ask us directly and we'll reply with the details.`;
    } else if(bodyEl){
      bodyEl.textContent = "Hi there! Have a question about a product, your order, or need help picking parts? Message us directly on WhatsApp.";
    }
    startBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
  };
  setMessage();

  const openPanel = ()=>{
    panel.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
  };
  const closePanel = ()=>{
    panel.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', ()=> panel.classList.contains('open') ? closePanel() : openPanel());
  closeBtn?.addEventListener('click', closePanel);
  document.addEventListener('click', e=>{
    if(!e.target.closest('.wa-widget')) closePanel();
  });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closePanel(); });
}

function fixLabels(){ document.querySelectorAll('label.f-label:not([for])').forEach(l=>{ const c=l.parentElement.querySelector('input,select,textarea'); if(!c) return; if(!c.id) c.id='f_'+Math.random().toString(36).slice(2,8); l.htmlFor=c.id; }); }
document.addEventListener('DOMContentLoaded', ()=>{
  Cart.updateBadge();
  Wishlist.updateBadge();
  initSearch();

  const mobileToggle = document.getElementById('mobileToggle');
  const mobileNav = document.getElementById('mobileNav');
  mobileToggle?.addEventListener('click', ()=> {
    mobileNav?.classList.toggle('open');
    mobileToggle.classList.toggle('active');
    mobileToggle.setAttribute('aria-expanded', mobileNav?.classList.contains('open') ? 'true' : 'false');
  });
  mobileNav?.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click', ()=>{ mobileNav.classList.remove('open'); mobileToggle?.classList.remove('active'); });
  });

  // Shop page: full catalog grid render if placeholder exists
  if(document.getElementById('shopGrid')){
    renderGrid('shopGrid', CATALOG);
    initFiltering();
  }
  // Home page top picks
  if(document.getElementById('topPicksGrid')){
    renderGrid('topPicksGrid', CATALOG.slice(0,4));
  }

  bindProductGridEvents(document);
  initProductDetails();
  renderCartPage();
  renderCheckoutPage();
  renderOrderConfirmation();
  renderWishlistPage();
  initBuilder();
  renderGuideList();
  renderGuideDetail();
  renderAccountPage();
  initAuthForms();
  renderComparePage();
  initTrackOrder();
  initB2BForm();
  Compare.updateBar();
  syncCompareToggles();
  initWhatsApp();
  initNewsletter();
  renderSetupsPage();
  fixLabels();
  document.querySelectorAll('[data-from]').forEach(el=>{ const k=el.dataset.from; const v=k==='setups'?Math.min(...DESK_SETUPS.map(setupTotal)):Math.min(...BUILD_PRESETS.filter(p=>p.use===(k==='creator'?'creator':'gaming')).map(presetTotal)); el.textContent='From '+money(v); });

  // Re-bind after any dynamic render (grid/related products use bindProductGridEvents already called above,
  // but re-run once more after product-details related grid renders asynchronously in same tick)
  bindProductGridEvents(document);
});

