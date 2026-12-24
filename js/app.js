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
const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&','<':'<','>':'>','"':'"',"'":'&#39;'}[ch]));
function imageSrc(value){
  const raw=String(value||'').trim();
  if(/^data:image\/(?:jpeg|png|webp|gif);base64,/i.test(raw))return raw;
  try{const u=new URL(raw,location.href);return u.protocol==='https:'?u.href:'';}catch{return '';}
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
function updateBadges(){const c=cart().reduce((sum,item)=>sum+(Number(item?.qty)||0),0);const w=wish().length;$$('[data-cart-count]').forEach(el=>{el.textContent=c;el.hidden=c===0;});$$('[data-wish-count]').forEach(el=>{el.textContent=w;el.hidden=w===0;});}
