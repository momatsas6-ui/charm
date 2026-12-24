(function(){
const KEYS={products:'charm_products_v1',cart:'charm_cart_v1',wish:'charm_wish_v1',orders:'charm_orders_v1'};
const seed=[
{id:'belt-cognac',name:'کمربند کلاسیک عسلی',category:'کمربند',price:1890000,stock:14,color:'عسلی',width:'3.5',desc:'چرم گاوی full-grain، سگک مات، طول قابل تنظیم.',image:'https://images.unsplash.com/photo-1702374114952-22041fd8c880?auto=format&fit=crop&w=900&q=82'},
{id:'belt-black',name:'کمربند مشکی مینیمال',category:'کمربند',price:1750000,stock:20,color:'مشکی',width:'3.2',desc:'چرم گاوی، لبه پرداخت‌شده، مناسب استفاده روزانه.',image:'https://images.unsplash.com/photo-1702374114952-22041fd8c880?auto=format&fit=crop&w=900&q=82'},
{id:'bag-shoulder',name:'کیف دوشی مینیمال',category:'کیف',price:4290000,stock:8,color:'قهوه‌ای',width:'',desc:'یک محفظه اصلی، آستر کتان، بند قابل تنظیم.',image:'https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=900&q=82'},
{id:'wallet-bi',name:'کیف پول دو لت',category:'کیف پول',price:1290000,stock:25,color:'عسلی',width:'',desc:'چندخانه کارت، فضای اسکناس، چرم نرم.',image:'https://images.unsplash.com/photo-1570549667552-8a73ebf96469?auto=format&fit=crop&w=900&q=82'},
{id:'card-holder',name:'جاکارتی اسلیم',category:'اکسسوری',price:690000,stock:30,color:'مشکی',width:'',desc:'۴ تا ۶ کارت، فرم باریک برای جیب.',image:'https://images.unsplash.com/photo-1512415047789-055da07059ee?auto=format&fit=crop&w=900&q=82'},
{id:'key-fob',name:'جاکلیدی حلقه‌ای',category:'اکسسوری',price:390000,stock:40,color:'عسلی',width:'',desc:'چرم ضخیم با حلقه فلزی.',image:'https://images.unsplash.com/photo-1675582090584-4ae9400f7326?auto=format&fit=crop&w=900&q=82'},
{id:'gift-set',name:'ست هدیه کمربند و کیف پول',category:'ست هدیه',price:2890000,stock:10,color:'عسلی',width:'',desc:'ست هماهنگ با بسته‌بندی پارچه‌ای.',image:'https://images.unsplash.com/photo-1772652013409-f4626b2a8b25?auto=format&fit=crop&w=900&q=82'},
{id:'belt-wide',name:'کمربند پهن کارگاهی',category:'کمربند',price:2100000,stock:9,color:'قهوه‌ای سوخته',width:'3.8',desc:'عرض بیشتر، دوخت زینی روی لبه‌ها.',image:'https://images.unsplash.com/photo-1702374114952-22041fd8c880?auto=format&fit=crop&w=900&q=82'}
];
const $= (s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>[...el.querySelectorAll(s)];
const toman=n=>new Intl.NumberFormat('fa-IR').format(Math.round(n||0))+' تومان';
const uid=()=>'p_'+Math.random().toString(36).slice(2,9);
const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function imageSrc(value){
  const raw=String(value||'').trim();
  if(/^data:image\/(?:jpeg|png|webp|gif);base64,/i.test(raw))return raw;
  try{const u=new URL(raw,location.href);return ['http:','https:'].includes(u.protocol)?u.href:'';}catch{return '';}
}
function load(key,fallback){try{const v=localStorage.getItem(key);return v===null?fallback:JSON.parse(v);}catch{return fallback;}}
function save(key,val){try{localStorage.setItem(key,JSON.stringify(val));return true;}catch(error){console.warn('Storage write failed:',error);toast('فضای ذخیره‌سازی مرورگر کافی نیست؛ تصویر کوچک‌تری انتخاب کنید.');return false;}}
function products(){
  let list=load(KEYS.products,null);
  if(!Array.isArray(list)){list=seed;save(KEYS.products,list);}
  const defaults=new Map(seed.map(item=>[item.id,item]));let changed=false;
  list=list.filter(p=>p&&typeof p==='object').map(p=>{
    const fallback=defaults.get(p.id);
    if(!p.image&&fallback?.image){changed=true;return Object.assign({},p,{image:fallback.image});}
    return p;
  });
  if(changed)save(KEYS.products,list);
  return list;
}
function setProducts(list){return save(KEYS.products,list);}
function cart(){const value=load(KEYS.cart,[]);return Array.isArray(value)?value:[];}
function setCart(c){const ok=save(KEYS.cart,c);updateBadges();return ok;}
function validCart(){
  const catalog=products();let changed=false;
  const lines=cart().map(line=>{
    if(!line||typeof line!=='object'){changed=true;return null;}const p=catalog.find(item=>item.id===line.id);const qty=Math.floor(Number(line.qty)||0);
    if(!p||Number(p.stock)<=0||qty<=0){changed=true;return null;}
    const safeQty=Math.min(qty,Math.max(0,Math.floor(Number(p.stock)||0)));
    if(safeQty!==qty)changed=true;
    return safeQty?{id:p.id,qty:safeQty}:null;
  }).filter(Boolean);
  if(changed)setCart(lines);
  return lines;
}
function wish(){const value=load(KEYS.wish,[]);return Array.isArray(value)?value:[];}
function setWish(w){const ok=save(KEYS.wish,w);updateBadges();return ok;}
function updateBadges(){const c=cart().reduce((s,i)=>s+i.qty,0);const w=wish().length;$$('[data-cart-count]').forEach(el=>{el.textContent=c;el.hidden=c===0;});$$('[data-wish-count]').forEach(el=>{el.textContent=w;el.hidden=w===0;});}
function toast(msg){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t);}t.textContent=msg;t.classList.add('show');clearTimeout(t._tm);t._tm=setTimeout(()=>t.classList.remove('show'),2200);}
function addToCart(id,qty=1){const p=products().find(x=>x.id===id);if(!p||Number(p.stock)<=0){toast('موجودی کافی نیست');return;}const c=validCart();const line=c.find(x=>x.id===id);const next=(line?line.qty:0)+Math.max(1,Math.floor(Number(qty)||1));if(next>Number(p.stock)){toast('بیش از موجودی');return;}if(line)line.qty=next;else c.push({id,qty:next});if(!setCart(c))return;toast('به سبد اضافه شد');}
function toggleWish(id){let w=wish();if(w.includes(id))w=w.filter(x=>x!==id);else w.push(id);if(!setWish(w))return;toast(w.includes(id)?'به علاقه‌مندی‌ها اضافه شد':'از علاقه‌مندی‌ها حذف شد');}
function route(){const hash=location.hash||'#/';const parts=hash.replace(/^#\/?/,'').split('/').filter(Boolean);const page=parts[0]||'home';const param=decodeURIComponent(parts[1]||'');$$('.view').forEach(v=>v.classList.remove('active'));$$('.nav a').forEach(a=>a.classList.remove('active'));const map={home:'view-home',shop:'view-shop',product:'view-product',cart:'view-cart',checkout:'view-checkout',wishlist:'view-wishlist',admin:'view-admin',about:'view-about',faq:'view-faq',contact:'view-contact',policies:'view-policies',success:'view-success'};const id=map[page]||'view-home';const view=document.getElementById(id);if(view)view.classList.add('active');const navSel={home:'#/',shop:'#/shop',cart:'#/cart',wishlist:'#/wishlist',admin:'#/admin',about:'#/about',faq:'#/faq',contact:'#/contact'}[page];if(navSel){const a=document.querySelector('.nav a[href="'+navSel+'"]');if(a)a.classList.add('active');}
if(page==='home')renderHome();if(page==='shop')renderShop();if(page==='product')renderProduct(param);if(page==='cart')renderCart();if(page==='checkout')renderCheckout();if(page==='wishlist')renderWishlist();if(page==='admin')renderAdmin();window.scrollTo(0,0);}
function mediaHTML(p){const src=imageSrc(p.image);return src?'<img src="'+esc(src)+'" alt="'+esc(p.name||'محصول چرمی')+'" loading="lazy" decoding="async">':'<div class="ph" aria-hidden="true">CHARM</div>';}
function productCard(p){const id=esc(p.id);return '<article class="pcard"><a class="pcard-media" href="#/product/'+id+'">'+mediaHTML(p)+'</a><div class="pcard-body"><div class="pcard-cat">'+esc(p.category||'')+'</div><h3><a href="#/product/'+id+'">'+esc(p.name)+'</a></h3><div class="pcard-price">'+toman(Number(p.price)||0)+'</div><div class="pcard-actions"><button class="btn btn-solid" data-add="'+id+'">افزودن به سبد</button><button class="btn btn-line" data-wish="'+id+'" aria-label="افزودن به علاقه‌مندی‌ها">♥</button></div></div></article>';}
function renderHome(){$('#home-products').innerHTML=products().slice(0,6).map(productCard).join('');}
function renderShop(){const q=($('#shop-q')?.value||'').trim();const cat=$('#shop-cat')?.value||'';const sort=$('#shop-sort')?.value||'new';let list=products().slice();if(q)list=list.filter(p=>(p.name+p.category+(p.desc||'')).includes(q));if(cat)list=list.filter(p=>p.category===cat);if(sort==='price-asc')list.sort((a,b)=>a.price-b.price);if(sort==='price-desc')list.sort((a,b)=>b.price-a.price);if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name,'fa'));const catSel=$('#shop-cat');if(catSel&&catSel.options.length<=1){[...new Set(products().map(p=>p.category))].forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=c;catSel.appendChild(o);});}$('#shop-grid').innerHTML=list.length?list.map(productCard).join(''):'<div class="empty">محصولی یافت نشد.</div>';$('#shop-count').textContent=list.length+' محصول';}
function renderProduct(id){
  const p=products().find(x=>x.id===id);const box=$('#product-root');
  if(!p){box.innerHTML='<div class="empty">محصول پیدا نشد. <a href="#/shop">بازگشت</a></div>';return;}
  const inWish=wish().includes(p.id);const safeId=esc(p.id);
  box.innerHTML='<div class="product-layout"><div class="gallery">'+mediaHTML(p)+'</div><div><div class="pcard-cat">'+esc(p.category)+'</div><h1 class="page-title" style="margin-top:.35rem">'+esc(p.name)+'</h1><p class="lede" style="margin-top:.75rem">'+esc(p.desc||'')+'</p><div class="price-lg" style="margin-top:1rem">'+toman(Number(p.price)||0)+'</div><p class="stock '+(Number(p.stock)<=0?'out':'')+'" style="margin-top:.35rem">'+(Number(p.stock)>0?'موجود · '+esc(p.stock)+' عدد':'ناموجود')+'</p><div class="opts">'+(p.color?'<div><div class="opt-label">رنگ</div><div class="swatches"><span class="swatch on">'+esc(p.color)+'</span></div></div>':'')+(p.width?'<div><div class="opt-label">عرض</div><div class="swatches"><span class="swatch on">'+esc(p.width)+'</span></div></div>':'')+'</div><div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1rem"><button class="btn btn-solid" data-add="'+safeId+'" '+(Number(p.stock)<=0?'disabled':'')+'>افزودن به سبد</button><button class="btn btn-line" data-wish="'+safeId+'">'+(inWish?'حذف از علاقه‌مندی':'علاقه‌مندی')+'</button><a class="btn btn-line" href="#/shop">بازگشت</a></div></div></div>';
}
function renderCart(){const c=validCart();const root=$('#cart-root');if(!c.length){root.innerHTML='<div class="empty">سبد خالی است. <a href="#/shop">فروشگاه</a></div>';return;}const list=products();let sum=0;const lines=c.map(line=>{const p=list.find(x=>x.id===line.id);if(!p)return '';const t=p.price*line.qty;sum+=t;return '<div class="cart-line"><div class="cart-thumb">'+(imageSrc(p.image)?'<img src="'+esc(imageSrc(p.image))+'" alt="" loading="lazy">':'')+'</div><div><strong>'+esc(p.name)+'</strong><div style="color:var(--muted);font-size:.85rem">'+toman(p.price)+'</div><div class="qty" style="margin-top:.4rem"><button type="button" data-qty="'+esc(p.id)+'" data-d="-1">−</button><span>'+line.qty+'</span><button type="button" data-qty="'+esc(p.id)+'" data-d="1">+</button></div></div><div style="text-align:left"><div>'+toman(t)+'</div><button class="btn btn-ghost" data-remove="'+esc(p.id)+'">حذف</button></div></div>';}).join('');const ship=sum>=3000000?0:120000;root.innerHTML='<div class="cart-layout"><div>'+lines+'</div><aside class="summary"><h3>خلاصه سفارش</h3><div class="sum-row"><span>جمع کالا</span><span>'+toman(sum)+'</span></div><div class="sum-row"><span>ارسال</span><span>'+(ship?toman(ship):'رایگان')+'</span></div><div class="sum-row total"><span>قابل پرداخت</span><span>'+toman(sum+ship)+'</span></div><a class="btn btn-solid full" style="margin-top:1rem" href="#/checkout">ادامه تسویه</a><a class="btn btn-line full" style="margin-top:.5rem" href="#/shop">ادامه خرید</a></aside></div>';}
function renderCheckout(){const c=validCart();const root=$('#checkout-root');if(!c.length){root.innerHTML='<div class="empty">سبدی نیست. <a href="#/shop">فروشگاه</a></div>';return;}let sum=0;const list=products();c.forEach(line=>{const p=list.find(x=>x.id===line.id);if(p)sum+=p.price*line.qty;});const ship=sum>=3000000?0:120000;root.innerHTML='<div class="checkout-layout"><form class="form-grid panel" id="checkout-form"><h3 style="font-family:var(--display)">اطلاعات گیرنده</h3><div class="field-row"><label class="field">نام<input name="name" required autocomplete="name"></label><label class="field">موبایل<input name="phone" required pattern="09[0-9]{9}" placeholder="09xxxxxxxxx" inputmode="numeric"></label></div><label class="field">استان / شهر<input name="city" required></label><label class="field">آدرس<textarea name="address" rows="3" required></textarea></label><label class="field">روش ارسال<select name="ship"><option value="post">پست پیشتاز</option><option value="tipax">تیپاکس</option><option value="courier">پیک تهران</option></select></label><label class="field">پرداخت (نمایشی)<select name="pay"><option>زرین‌پال (شبیه‌سازی)</option><option>کارت به کارت (شبیه‌سازی)</option></select></label><button class="btn btn-solid" type="submit">ثبت سفارش و پرداخت نمایشی</button><p class="note">دمو است؛ پرداخت واقعی انجام نمی‌شود و اطلاعات فقط در همین مرورگر ذخیره می‌شود. اطلاعات واقعی وارد نکنید.</p></form><aside class="summary"><h3>مبلغ</h3><div class="sum-row"><span>کالا</span><span>'+toman(sum)+'</span></div><div class="sum-row"><span>ارسال</span><span>'+(ship?toman(ship):'رایگان')+'</span></div><div class="sum-row total"><span>جمع</span><span>'+toman(sum+ship)+'</span></div></aside></div>';$('#checkout-form').onsubmit=(e)=>{
  e.preventDefault();const fd=new FormData(e.target);const latestCart=validCart();const catalog=products();
  if(!latestCart.length){toast('سبد خرید خالی است');location.hash='#/cart';return;}
  const invalid=latestCart.find(line=>{const product=catalog.find(p=>p.id===line.id);return !product||Number(product.stock)<line.qty;});
  if(invalid){toast('موجودی یکی از محصولات تغییر کرده است؛ سبد را بررسی کنید.');location.hash='#/cart';return;}
  const latestSubtotal=latestCart.reduce((total,line)=>{const product=catalog.find(p=>p.id===line.id);return total+(Number(product.price)||0)*line.qty;},0);
  const latestShipping=latestSubtotal>=3000000?0:120000;
  const order={id:'ORD-'+Date.now().toString().slice(-8),at:new Date().toISOString(),name:String(fd.get('name')||''),phone:String(fd.get('phone')||''),city:String(fd.get('city')||''),address:String(fd.get('address')||''),ship:String(fd.get('ship')||''),pay:String(fd.get('pay')||''),items:latestCart.map(line=>({id:line.id,qty:line.qty})),total:latestSubtotal+latestShipping};
  const ps=catalog.map(p=>{const line=latestCart.find(x=>x.id===p.id);return line?Object.assign({},p,{stock:Math.max(0,Number(p.stock)-line.qty)}):p;});
  if(!setProducts(ps))return;
  const orders=load(KEYS.orders,[]);if(!Array.isArray(orders))return;orders.unshift(order);if(!save(KEYS.orders,orders))return;
  setCart([]);location.hash='#/success/'+order.id;
};}
function renderWishlist(){const ids=wish();const list=products().filter(p=>ids.includes(p.id));$('#wishlist-root').innerHTML=list.length?'<div class="grid-prod">'+list.map(productCard).join('')+'</div>':'<div class="empty">علاقه‌مندی خالی است.</div>';}
function renderAdmin(){
  const list=products();
  $('#admin-list').innerHTML=list.map(p=>'<div class="admin-item">'+(imageSrc(p.image)?'<img src="'+esc(imageSrc(p.image))+'" alt="" loading="lazy">':'<div class="th">IMG</div>')+'<div><strong>'+esc(p.name)+'</strong><small>'+esc(p.category)+' · '+toman(Number(p.price)||0)+' · موجودی '+esc(p.stock)+'</small></div><div class="table-actions"><button class="btn btn-line" data-edit="'+esc(p.id)+'">ویرایش</button><button class="btn btn-line" data-del="'+esc(p.id)+'">حذف</button></div></div>').join('')||'<div class="empty">محصولی نیست.</div>';
  const orders=load(KEYS.orders,[]);
  $('#admin-orders').innerHTML=Array.isArray(orders)&&orders.length?orders.slice(0,8).map(o=>'<div class="admin-item" style="grid-template-columns:1fr"><div><strong>'+esc(o.id)+'</strong><small>'+esc(o.name)+' · '+esc(o.phone)+' · '+toman(Number(o.total)||0)+'</small></div></div>').join(''):'<div class="empty">سفارشی نیست.</div>';
}
function fillAdminForm(p){
  const f=$('#admin-form');if(!f)return;
  const set=(name,value)=>{const field=f.elements.namedItem(name);if(field)field.value=value??'';};
  set('id',p?.id||'');set('name',p?.name||'');set('category',p?.category||'کمربند');set('price',p?.price||'');set('stock',p?.stock??10);set('color',p?.color||'');set('width',p?.width||'');set('desc',p?.desc||'');set('image',p?.image||'');
  const prev=$('#img-preview');const src=imageSrc(p?.image);
  if(src){prev.src=src;prev.classList.add('on');}else{prev.removeAttribute('src');prev.classList.remove('on');}
}
document.addEventListener('click',(e)=>{const add=e.target.closest('[data-add]');if(add)addToCart(add.getAttribute('data-add'));const w=e.target.closest('[data-wish]');if(w){toggleWish(w.getAttribute('data-wish'));if(location.hash.startsWith('#/product')||location.hash.startsWith('#/wishlist'))route();}const rm=e.target.closest('[data-remove]');if(rm){setCart(cart().filter(x=>x.id!==rm.getAttribute('data-remove')));renderCart();}const qbtn=e.target.closest('[data-qty]');if(qbtn){const id=qbtn.getAttribute('data-qty');const d=+qbtn.getAttribute('data-d');const c=validCart().map(x=>x.id===id?Object.assign({},x,{qty:x.qty+d}):x).filter(x=>x.qty>0);const p=products().find(x=>x.id===id);const line=c.find(x=>x.id===id);if(line&&p&&line.qty>p.stock){toast('بیش از موجودی');return;}setCart(c);renderCart();}const del=e.target.closest('[data-del]');if(del){if(!confirm('حذف این محصول؟'))return;const remaining=products().filter(p=>p.id!==del.getAttribute('data-del'));if(!setProducts(remaining))return;setCart(cart().filter(line=>remaining.some(p=>p.id===line.id)));renderAdmin();toast('حذف شد');}const ed=e.target.closest('[data-edit]');if(ed){const p=products().find(x=>x.id===ed.getAttribute('data-edit'));fillAdminForm(p);toast('برای ذخیره فرم را ثبت کنید');window.scrollTo({top:0,behavior:'smooth'});}});
document.addEventListener('input',(e)=>{if(['shop-q','shop-cat','shop-sort'].includes(e.target.id))renderShop();});
document.addEventListener('change',(e)=>{if(['shop-q','shop-cat','shop-sort'].includes(e.target.id))renderShop();});
function initAdminForm(){const form=$('#admin-form');if(!form)return;form.onsubmit=(e)=>{e.preventDefault();const fd=new FormData(form);const rawImage=(fd.get('image')||'').trim();const safeImage=imageSrc(rawImage);if(rawImage&&!safeImage){toast('آدرس تصویر باید HTTPS یا HTTP معتبر باشد.');return;}const item={id:(fd.get('id')||'').trim()||uid(),name:(fd.get('name')||'').trim(),category:(fd.get('category')||'').trim()||'سایر',price:Math.max(0,+fd.get('price')||0),stock:Math.max(0,+fd.get('stock')||0),color:(fd.get('color')||'').trim(),width:(fd.get('width')||'').trim(),desc:(fd.get('desc')||'').trim(),image:safeImage};if(!item.name||!item.price){toast('نام و قیمت الزامی است');return;}let list=products();const idx=list.findIndex(x=>x.id===item.id);if(idx>=0)list[idx]=item;else list.unshift(item);if(!setProducts(list))return;fillAdminForm(null);form.reset();$('#img-preview').classList.remove('on');renderAdmin();toast('محصول ذخیره شد');};const file=$('#img-file');const drop=$('#img-drop');function readFile(file){if(!file)return;if(!/^image\/(?:jpeg|png|webp|gif)$/i.test(file.type)){toast('فقط تصویر JPG، PNG یا WebP مجاز است.');return;}
if(file.size>12*1024*1024){toast('حجم تصویر بیشتر از ۱۲ مگابایت است.');return;}
const r=new FileReader();r.onload=()=>{
  const img=new Image();img.onload=()=>{
    const max=1200,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
    const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
    const ctx=canvas.getContext('2d');if(!ctx){toast('فشرده‌سازی تصویر انجام نشد.');return;}
    ctx.drawImage(img,0,0,canvas.width,canvas.height);const data=canvas.toDataURL('image/webp',0.78);
    form.elements.namedItem('image').value=data;const prev=$('#img-preview');prev.src=data;prev.classList.add('on');toast('تصویر بهینه شد.');
  };img.onerror=()=>toast('فایل تصویر قابل خواندن نیست.');img.src=String(r.result);
};r.onerror=()=>toast('خواندن فایل ناموفق بود.');r.readAsDataURL(file);}if(file)file.onchange=()=>readFile(file.files[0]);if(drop){drop.onclick=()=>file&&file.click();drop.ondragover=(e)=>{e.preventDefault();drop.classList.add('drag');};drop.ondragleave=()=>drop.classList.remove('drag');drop.ondrop=(e)=>{e.preventDefault();drop.classList.remove('drag');readFile(e.dataTransfer.files[0]);}}$('#reset-seed')?.addEventListener('click',()=>{if(!confirm('بازگشت به محصولات نمونه؟'))return;if(!setProducts(seed))return;renderAdmin();toast('محصولات نمونه بارگذاری شد');});}
const header=$('#header');window.addEventListener('scroll',()=>header&&header.classList.toggle('scrolled',scrollY>8),{passive:true});const burger=$('#menuBtn'),nav=$('#nav');if(burger&&nav){burger.onclick=()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o?'true':'false');};nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}));}
window.addEventListener('hashchange',route);updateBadges();initAdminForm();route();
})();
