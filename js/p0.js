(function(){
"use strict";
var KEYS={p:"charm_products_v1",c:"charm_cart_v1",w:"charm_wish_v1",o:"charm_orders_v1"};
var seed=[
{id:"belt-cognac",name:"کمربند کلاسیک عسلی",category:"کمربند",price:1890000,stock:14,color:"عسلی",width:"3.5",desc:"چرم گاوی full-grain، سگک مات.",image:"https://images.unsplash.com/photo-1702374114952-22041fd8c880?auto=format&fit=crop&w=900&q=80"},
{id:"belt-black",name:"کمربند مشکی مینیمال",category:"کمربند",price:1750000,stock:20,color:"مشکی",width:"3.2",desc:"چرم گاوی، مناسب استفاده روزانه.",image:"https://images.unsplash.com/photo-1702374114952-22041fd8c880?auto=format&fit=crop&w=900&q=80"},
{id:"bag-shoulder",name:"کیف دوشی مینیمال",category:"کیف",price:4290000,stock:8,color:"قهوه‌ای",width:"",desc:"یک محفظه، آستر کتان، بند قابل تنظیم.",image:"https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=900&q=80"},
{id:"wallet-bi",name:"کیف پول دو لت",category:"کیف پول",price:1290000,stock:25,color:"عسلی",width:"",desc:"چندخانه کارت و فضای اسکناس.",image:"https://images.unsplash.com/photo-1570549667552-8a73ebf96469?auto=format&fit=crop&w=900&q=80"},
{id:"card-holder",name:"جاکارتی اسلیم",category:"اکسسوری",price:690000,stock:30,color:"مشکی",width:"",desc:"فرم باریک برای جیب.",image:"https://images.unsplash.com/photo-1512415047789-055da07059ee?auto=format&fit=crop&w=900&q=80"},
{id:"key-fob",name:"جاکلیدی حلقه‌ای",category:"اکسسوری",price:390000,stock:40,color:"عسلی",width:"",desc:"چرم ضخیم با حلقه فلزی.",image:"https://images.unsplash.com/photo-1675582090584-4ae9400f7326?auto=format&fit=crop&w=900&q=80"},
{id:"gift-set",name:"ست هدیه کمربند و کیف پول",category:"ست هدیه",price:2890000,stock:10,color:"عسلی",width:"",desc:"ست هماهنگ با بسته‌بندی پارچه‌ای.",image:"https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=900&q=80"},
{id:"belt-wide",name:"کمربند پهن کارگاهی",category:"کمربند",price:2100000,stock:9,color:"قهوه‌ای سوخته",width:"3.8",desc:"عرض بیشتر، دوخت زینی.",image:"https://images.unsplash.com/photo-1702374114952-22041fd8c880?auto=format&fit=crop&w=900&q=80"}
];
var $=function(s,el){return (el||document).querySelector(s)};
var $$=function(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s))};
function toman(n){return new Intl.NumberFormat("fa-IR").format(Math.round(n||0))+" تومان"}
function uid(){return "p_"+Math.random().toString(36).slice(2,9)}
function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,function(ch){return {"&":"&","<":"<",">":">","\"":""","'":"&#39;"}[ch]})}
function imgOk(v){v=String(v||"").trim();if(/^data:image\//i.test(v))return v;try{var u=new URL(v,location.href);return u.protocol==="https:"?u.href:""}catch(e){return ""}}
function load(k,fb){try{var v=localStorage.getItem(k);return v===null?fb:JSON.parse(v)}catch(e){return fb}}
function save(k,val){try{localStorage.setItem(k,JSON.stringify(val));return true}catch(e){toast("ذخیره ممکن نیست (فضای مرورگر).");return false}}
function products(){var list=load(KEYS.p,null);if(!Array.isArray(list)||!list.length){list=seed.slice();save(KEYS.p,list)}return list}
function setProducts(list){return save(KEYS.p,list)}
function cart(){var v=load(KEYS.c,[]);return Array.isArray(v)?v:[]}
function setCart(c){var ok=save(KEYS.c,c);badges();return ok}
function validCart(){var cat=products(),changed=false;var lines=cart().map(function(line){if(!line||typeof line!=="object"){changed=true;return null}var p=cat.find(function(x){return x.id===line.id});var qty=Math.floor(Number(line.qty)||0);if(!p||Number(p.stock)<=0||qty<=0){changed=true;return null}var safe=Math.min(qty,Math.floor(Number(p.stock)||0));if(safe!==qty)changed=true;return safe?{id:p.id,qty:safe}:null}).filter(Boolean);if(changed)setCart(lines);return lines}
function wish(){var v=load(KEYS.w,[]);return Array.isArray(v)?v:[]}
function setWish(w){var ok=save(KEYS.w,w);badges();return ok}
function badges(){var c=validCart().reduce(function(s,i){return s+(Number(i.qty)||0)},0);var w=wish().length;$$("[data-cart-count]").forEach(function(el){el.textContent=c;el.hidden=c===0});$$("[data-wish-count]").forEach(function(el){el.textContent=w;el.hidden=w===0})}
function toast(msg){var t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";t.className="toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(t._tm);t._tm=setTimeout(function(){t.classList.remove("show")},2200)}
function addToCart(id){var p=products().find(function(x){return x.id===id});if(!p||Number(p.stock)<=0){toast("موجودی کافی نیست");return}var c=validCart();var line=c.find(function(x){return x.id===id});var next=(line?line.qty:0)+1;if(next>Number(p.stock)){toast("بیش از موجودی");return}if(line)line.qty=next;else c.push({id:id,qty:1});if(setCart(c))toast("به سبد اضافه شد")}
