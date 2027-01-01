(function(){
"use strict";

/* ================= Catalog: Outfitters men sale style ================= */
var CATEGORIES=['ALL','SWEATERS','SWEATSHIRTS','OUTERWEAR','SHIRTS','SHORTS','JEANS','TROUSERS','ACTIVEWEAR','FOOTWEAR','ACCESSORIES','UNDERWEAR','FRAGRANCES'];
var PRODUCTS=[
 /* OUTERWEAR */
 {id:'embroidered-denim-jacket', slot:'top', cat:'OUTERWEAR', name:'Embroidered Denim Jacket', fit:'Relaxed Fit | Men',
  was:14990, price:10490, img:'assets/embroidered-denim-jacket-front.jpg',
  alt:'Light blue denim trucker jacket with embroidered artwork, shown flat',
  desc:'Washed denim with statement embroidery across the chest, button front and twin flap pockets.',
  fabric:'100% cotton denim', sizes:'S – XXL'},
 {id:'denim-zipper-jacket', slot:'top', cat:'OUTERWEAR', name:'Denim Zipper Jacket', fit:'Regular Fit | Men',
  was:12990, price:9090, img:'assets/denim-zipper-jacket-front.jpg',
  alt:'Model wearing a black zip-up denim jacket',
  desc:'Black-wash denim with a full zip front, ribbed collar and clean minimal lines.',
  fabric:'Cotton denim, matte finish', sizes:'S – XXL'},
 {id:'suede-zipper-jacket', slot:'top', cat:'OUTERWEAR', name:'Suede Zipper Jacket', fit:'Regular Fit | Men',
  was:16990, price:11890, img:'assets/suede-zipper-jacket-front.jpg',
  alt:'Model wearing a brown suede zipper bomber jacket',
  desc:'Soft-touch suede bomber with a metal zip, ribbed cuffs and a tailored regular fit.',
  fabric:'Suede-look shell, quilted lining', sizes:'S – XXL'},
 {id:'denim-jacket', slot:'top', cat:'OUTERWEAR', name:'Trucker Denim Jacket', fit:'Regular Fit | Men',
  was:9999, price:7999, img:'assets/denim-jacket-front.jpg',
  alt:'Model wearing a blue denim trucker jacket',
  desc:'Mid-blue washed denim, metal buttons, chest flap pockets.',
  fabric:'100% cotton denim', sizes:'S – XXL'},
 {id:'bomber-jacket', slot:'top', cat:'OUTERWEAR', name:'Olive Bomber Jacket', fit:'Regular Fit | Men',
  was:12490, price:8990, img:'assets/bomber-jacket-front.jpg',
  alt:'Model wearing an olive green bomber jacket over a white tee',
  desc:'Matte shell, ribbed trims and a utility sleeve pocket.',
  fabric:'Water-repellent matte shell', sizes:'S – XXL'},
 /* SWEATERS */
 {id:'abstract-sweater', slot:'top', cat:'SWEATERS', name:'Abstract Print Sweater', short:'Abstract Sweater', fit:'Regular Fit | Men',
  was:8490, price:5890, img:'assets/abstract-sweater-front.jpg',
  alt:'Model wearing a dark abstract-pattern knit sweater',
  desc:'All-over abstract intarsia knit with a ribbed crew neck, cuffs and hem.',
  fabric:'Acrylic-wool blend knit', sizes:'S – XXL'},
 {id:'knit-sweater', slot:'top', cat:'SWEATERS', name:'Grey Crew Knit Sweater', fit:'Regular Fit | Men',
  was:7490, price:5240, img:'assets/knit-sweater-front.jpg',
  alt:'Model wearing a plain grey crew-neck knit sweater',
  desc:'Fine-gauge grey knit that layers cleanly over shirts and tees.',
  fabric:'Cotton-acrylic fine knit', sizes:'S – XXL'},
 /* SWEATSHIRTS */
 {id:'crew-sweatshirt', slot:'top', cat:'SWEATSHIRTS', name:'Navy Crew Sweatshirt', fit:'Regular Fit | Men',
  was:6490, price:4540, img:'assets/crew-sweatshirt-front.jpg',
  alt:'Model wearing a plain navy crew-neck sweatshirt',
  desc:'Brushed-back fleece sweatshirt with ribbed trims and a clean chest.',
  fabric:'Cotton-poly brushed fleece', sizes:'S – XXL'},
 {id:'hoodie', slot:'top', cat:'SWEATSHIRTS', name:'Charcoal Fleece Hoodie', fit:'Regular Fit | Men',
  was:8490, price:5990, img:'assets/hoodie-front.jpg',
  alt:'Model wearing a dark grey pullover hoodie',
  desc:'Brushed fleece inside, kangaroo pocket, double-lined hood.',
  fabric:'Cotton-poly fleece, 320 GSM', sizes:'S – XXL'},
 /* SHIRTS */
 {id:'oxford-shirt', slot:'top', cat:'SHIRTS', name:'Sky Oxford Shirt', fit:'Slim Fit | Men',
  was:6990, price:4990, img:'assets/oxford-shirt-front.jpg',
  alt:'Model wearing a light blue oxford button-down shirt with grey trousers',
  desc:'Breathable cotton oxford with a button-down collar.',
  fabric:'100% cotton oxford', sizes:'S – XXL'},
 {id:'white-shirt', slot:'top', cat:'SHIRTS', name:'White Formal Shirt', fit:'Slim Fit | Men',
  was:5990, price:4490, img:'assets/white-shirt-front.jpg',
  alt:'Model wearing a plain white formal dress shirt',
  desc:'Crisp poplin, sharp collar — the office essential.',
  fabric:'Cotton poplin, easy-iron', sizes:'S – XXL'},
 {id:'polo-shirt', slot:'top', cat:'SHIRTS', name:'Navy Pique Polo', fit:'Regular Fit | Men',
  was:4490, price:3490, img:'assets/polo-shirt-front.jpg',
  alt:'Model wearing a navy blue short-sleeve polo shirt',
  desc:'Textured pique knit with a ribbed collar and cuffs.',
  fabric:'Cotton pique knit', sizes:'S – XXL'},
 {id:'white-tee', slot:'top', cat:'SHIRTS', name:'Essential White Tee', fit:'Regular Fit | Men',
  was:2490, price:1990, img:'assets/white-tee-front.jpg',
  alt:'Model wearing a plain white crew-neck t-shirt with dark jeans',
  desc:'Heavyweight jersey, pre-shrunk, holds its shape.',
  fabric:'Heavyweight cotton jersey', sizes:'S – XXL'},
 {id:'olive-tee', slot:'top', cat:'SHIRTS', name:'Olive Crew Tee', fit:'Regular Fit | Men',
  was:2790, price:2190, img:'assets/olive-tee-front.jpg',
  alt:'Model wearing a plain olive green crew-neck t-shirt',
  desc:'Garment-dyed olive with a clean crew neckline.',
  fabric:'Garment-dyed cotton jersey', sizes:'S – XXL'},
 {id:'kurta', slot:'top', cat:'SHIRTS', name:'Classic Cream Kurta', fit:'Regular Fit | Men',
  was:8990, price:6490, img:'assets/kurta-front.jpg',
  alt:'Model wearing a cream kurta with matching pajama',
  desc:'Fine cotton kurta-pajama set for Eid and festive days.',
  fabric:'Fine cotton, breathable weave', sizes:'S – XXL'},
 /* SHORTS */
 {id:'shorts', slot:'bottom', cat:'SHORTS', name:'Grey Casual Shorts', fit:'Regular Fit | Men',
  was:3990, price:2990, img:'assets/shorts-front.jpg',
  alt:'Model wearing grey casual shorts with white sneakers',
  desc:'Above-knee cut, drawstring waist, deep pockets.',
  fabric:'Cotton twill', sizes:'Waist 28 – 40'},
 {id:'chino-shorts', slot:'bottom', cat:'SHORTS', name:'Blue Chino Shorts', fit:'Slim Fit | Men',
  was:3490, price:2440, img:'assets/chino-shorts-front.jpg',
  alt:'Model wearing blue chino shorts',
  desc:'Tailored chino short with a clean flat front.',
  fabric:'Stretch cotton twill', sizes:'Waist 28 – 40'},
 /* JEANS */
 {id:'blue-jeans', slot:'bottom', cat:'JEANS', name:'Indigo Slim Jeans', fit:'Slim Fit | Men',
  was:7490, price:5490, img:'assets/blue-jeans-front.jpg',
  alt:'Model wearing slim-fit indigo blue jeans',
  desc:'Stretch denim, tapered leg, mid-rise waist.',
  fabric:'Stretch denim, 98% cotton', sizes:'Waist 28 – 40'},
 {id:'black-jeans', slot:'bottom', cat:'JEANS', name:'Black Slim Jeans', fit:'Slim Fit | Men',
  was:6990, price:4990, img:'assets/black-jeans-front.jpg',
  alt:'Model wearing black slim-fit jeans',
  desc:'Stay-black wash that does not fade to grey.',
  fabric:'Stay-black stretch denim', sizes:'Waist 28 – 40'},
 /* TROUSERS */
 {id:'chino-trouser', slot:'bottom', cat:'TROUSERS', name:'Khaki Stretch Chino', fit:'Slim Fit | Men',
  was:5990, price:4490, img:'assets/chino-trouser-front.jpg',
  alt:'Model wearing khaki slim-fit chino trousers',
  desc:'Cotton-twill with 2% stretch for all-day comfort.',
  fabric:'Stretch cotton twill', sizes:'Waist 28 – 40'},
 {id:'formal-trouser', slot:'bottom', cat:'TROUSERS', name:'Charcoal Formal Trouser', fit:'Regular Fit | Men',
  was:6490, price:4990, img:'assets/formal-trouser-front.jpg',
  alt:'Model wearing dark grey formal dress trousers',
  desc:'Flat front, creased leg, wrinkle-resistant finish.',
  fabric:'Poly-viscose, wrinkle resistant', sizes:'Waist 28 – 40'},
 /* ACTIVEWEAR */
 {id:'track-jacket', slot:'top', cat:'ACTIVEWEAR', name:'Navy Track Jacket', fit:'Athletic Fit | Men',
  was:7990, price:5590, img:'assets/track-jacket-front.jpg',
  alt:'Model wearing a navy athletic zip-up track jacket',
  desc:'Lightweight training jacket with contrast piping and zip pockets.',
  fabric:'Breathable performance knit', sizes:'S – XXL'},
 {id:'jogger', slot:'bottom', cat:'ACTIVEWEAR', name:'Black Training Jogger', fit:'Athletic Fit | Men',
  was:4990, price:3490, img:'assets/jogger-front.jpg',
  alt:'Model wearing black jogger pants with a white tee',
  desc:'Tapered jogger with elastic cuffs and a drawstring waist.',
  fabric:'Four-way stretch knit', sizes:'S – XXL'},
 /* FOOTWEAR */
 {id:'white-sneakers', slot:'shoe', cat:'FOOTWEAR', name:'White Court Sneakers', fit:'Regular Fit | Men',
  was:9990, price:7990, img:'assets/white-sneakers-front.jpg',
  alt:'A single white low-top leather sneaker on a studio background',
  desc:'Full-grain leather upper, cushioned insole.',
  fabric:'Leather upper, rubber cupsole', sizes:'UK 7 – 11'},
 {id:'running-shoes', slot:'shoe', cat:'FOOTWEAR', name:'Velocity Running Shoes', fit:'Regular Fit | Men',
  was:12990, price:9490, img:'assets/running-shoes-front.jpg',
  alt:'Athletic running shoes photographed against a red background',
  desc:'Featherlight knit, responsive foam midsole.',
  fabric:'Engineered knit, foam midsole', sizes:'UK 7 – 11'},
 {id:'loafers', slot:'shoe', cat:'FOOTWEAR', name:'Brown Leather Loafers', fit:'Regular Fit | Men',
  was:8990, price:6990, img:'assets/loafers-front.jpg',
  alt:'A pair of brown leather loafers on a white background',
  desc:'Hand-finished leather, slip-on ease for formal days.',
  fabric:'Genuine leather upper', sizes:'UK 7 – 11'},
 {id:'boots', slot:'shoe', cat:'FOOTWEAR', name:'Tan Leather Boots', fit:'Regular Fit | Men',
  was:14990, price:10990, img:'assets/boots-front.jpg',
  alt:'A brown leather lace-up ankle boot on a white background',
  desc:'Full-grain leather, padded collar, grip outsole.',
  fabric:'Full-grain leather, padded collar', sizes:'UK 7 – 11'},
 /* UNDERWEAR */
 {id:'boxer-briefs', slot:null, cat:'UNDERWEAR', name:'Boxer Briefs — 3 Pack', fit:'Regular Fit | Men',
  was:2990, price:2090, img:'assets/boxer-briefs-front.jpg',
  alt:'Model wearing grey boxer briefs',
  desc:'Stretch cotton boxer briefs with a no-roll waistband, pack of three.',
  fabric:'Stretch cotton jersey', sizes:'S – XL'},
 /* FRAGRANCES */
 {id:'fragrance', slot:'acc', cat:'FRAGRANCES', name:'Noir Eau de Parfum 100ml', fit:'Men',
  was:9490, price:6640, img:'assets/fragrance-front.jpg',
  alt:'A luxury perfume bottle in dramatic studio lighting',
  desc:'Dark woody notes of amber, leather and spice. Long-lasting evening scent.',
  fabric:'Eau de parfum, 100 ml', sizes:'100 ml'},
 /* ACCESSORIES (builder + ALL) */
 {id:'cap', slot:'acc', cat:'ACCESSORIES', name:'Navy Baseball Cap', fit:'One Size | Men',
  was:1990, price:1490, img:'assets/cap-front.jpg',
  alt:'A navy blue baseball cap on a white background',
  desc:'Six-panel cotton twill, adjustable strap.',
  fabric:'Cotton twill', sizes:'One size'},
 {id:'belt', slot:'acc', cat:'ACCESSORIES', name:'Brown Leather Belt', fit:'Regular Fit | Men',
  was:2690, price:1990, img:'assets/belt-front.jpg',
  alt:'A coiled brown leather belt with a metal buckle',
  desc:'Genuine leather strap, brushed metal buckle.',
  fabric:'Genuine leather', sizes:'Waist 30 – 40'},
 {id:'watch', slot:'acc', cat:'ACCESSORIES', name:'Steel Chrono Watch', fit:'Men',
  was:11990, price:8490, img:'assets/watch-front.jpg',
  alt:'A steel chronograph wristwatch on a dark surface',
  desc:'Stainless steel case, mineral glass, 5ATM water resistance.',
  fabric:'Stainless steel, mineral glass', sizes:'One size'},
 {id:'sunglasses', slot:'acc', cat:'ACCESSORIES', name:'Black Wayfarer Sunglasses', fit:'One Size | Men',
  was:3490, price:2490, img:'assets/sunglasses-front.jpg',
  alt:'Black wayfarer sunglasses on a white background',
  desc:'Polarized UV400 lenses, matte acetate frame.',
  fabric:'Acetate frame, polarized lens', sizes:'One size'},
 {id:'wallet', slot:'acc', cat:'ACCESSORIES', name:'Tan Leather Wallet', fit:'Men',
  was:3990, price:2990, img:'assets/wallet-front.jpg',
  alt:'A tan brown leather bifold wallet',
  desc:'Full-grain leather, eight card slots, RFID lining.',
  fabric:'Full-grain leather', sizes:'One size'},
 {id:'backpack', slot:'acc', cat:'ACCESSORIES', name:'Black City Backpack', fit:'Men',
  was:8990, price:6490, img:'assets/backpack-front.jpg',
  alt:'A black backpack on a white background',
  desc:'Padded 15-inch laptop sleeve, water-repellent shell.',
  fabric:'Water-repellent polyester', sizes:'22 L'},
 {id:'beanie', slot:'acc', cat:'ACCESSORIES', name:'Charcoal Ribbed Knit Beanie', fit:'One Size | Men',
  was:1790, price:1290, img:'assets/beanie-front.jpg',
  alt:'A charcoal grey ribbed knit beanie with a folded cuff on a white background',
  desc:'Soft ribbed knit with a folded cuff — warm, snug and easy to pair with any winter look.',
  fabric:'Ribbed acrylic knit', sizes:'One size'}
];
function byId(id){for(var i=0;i<PRODUCTS.length;i++)if(PRODUCTS[i].id===id)return PRODUCTS[i];return null;}
function slotItems(slot){return PRODUCTS.filter(function(p){return p.slot===slot;});}
function fmt(n){return 'PKR '+n.toLocaleString('en-PK');}
function offPct(p){return Math.floor((1-p.price/p.was)*100);}
function el(id){return document.getElementById(id);}
function priceHTML(p){
  return '<span class="was">'+fmt(p.was)+'</span><span class="now">'+fmt(p.price)+'</span>'+
    '<span class="off">-'+offPct(p)+'%</span>';
}


/* ===== Colour, rating, stock, reviews (demo storefront data) ===== */
var COLORS={
 'embroidered-denim-jacket':['Light Blue','#8fb4d6'],'denim-zipper-jacket':['Black','#1c1c1e'],
 'suede-zipper-jacket':['Brown','#7a4a2b'],'denim-jacket':['Blue','#3d5a80'],'bomber-jacket':['Olive','#5b6236'],
 'abstract-sweater':['Black','#232326'],'knit-sweater':['Grey','#8a8d90'],'crew-sweatshirt':['Navy','#1f2a4a'],
 'hoodie':['Grey','#4a4d52'],'oxford-shirt':['Light Blue','#a8c6e0'],'white-shirt':['White','#f5f5f2'],
 'polo-shirt':['Navy','#1f2a4a'],'white-tee':['White','#f5f5f2'],'olive-tee':['Olive','#6b7248'],
 'kurta':['Cream','#efe6cf'],'shorts':['Grey','#8a8d90'],'chino-shorts':['Blue','#3d5a80'],
 'blue-jeans':['Blue','#2e4a73'],'black-jeans':['Black','#1c1c1e'],'chino-trouser':['Khaki','#b3a284'],
 'formal-trouser':['Grey','#4a4d52'],'track-jacket':['Navy','#1f2a4a'],'jogger':['Black','#1c1c1e'],
 'white-sneakers':['White','#f5f5f2'],'running-shoes':['Grey','#8a8d90'],'loafers':['Brown','#7a4a2b'],
 'boots':['Brown','#8a5a33'],'boxer-briefs':['Grey','#8a8d90'],'fragrance':['Black','#141416'],
 'cap':['Navy','#1f2a4a'],'belt':['Brown','#7a4a2b'],'watch':['Silver','#c9ccd1'],
 'sunglasses':['Black','#141416'],'wallet':['Brown','#a06a3b'],'backpack':['Black','#1c1c1e'],
 'beanie':['Charcoal','#3a3a3e']
};
function hashOf(str){var h=0;for(var i=0;i<str.length;i++){h=(h*31+str.charCodeAt(i))%997;}return h;}
function colorOf(p){return COLORS[p.id]||['Multi','#999'];}
function ratingOf(p){return Math.round((3.9+(hashOf(p.id)%10)/10)*10)/10;}
function reviewCountOf(p){return 18+(hashOf(p.id+'r')%240);}
function stockOf(p){return 2+(hashOf(p.id+'s')%14);}
function starsHTML(r){
  var full=Math.round(r),out='';
  for(var i=1;i<=5;i++)out+='<span class="'+(i<=full?'':'dim')+'">★</span>';
  return '<span class="stars" aria-label="Rated '+r+' out of 5">'+out+'</span>';
}
function stockHTML(p){
  var n=stockOf(p);
  return n<=5?'<span class="stock-low">Only '+n+' left</span>':'<span class="stock-ok">In stock</span>';
}
var REVIEW_TEXT=[
 ['Ahmed R.','Lahore','Fabric quality is better than expected for the sale price. Fit was exactly as the size finder suggested.'],
 ['Bilal K.','Karachi','Delivered in two days with COD. Colour matches the photos, stitching is clean.'],
 ['Usman T.','Islamabad','Good value at this discount. I would size up if you like a relaxed fit.'],
 ['Hamza S.','Faisalabad','Second order from this sale — quality is consistent and exchange for size was easy.'],
 ['Ali M.','Rawalpindi','Looks premium in person. The 3D back view helped me decide before ordering.'],
 ['Danish A.','Multan','Comfortable all day and the material feels durable. Recommended at sale price.']
];
function reviewsFor(p){
  var a=REVIEW_TEXT[hashOf(p.id)%REVIEW_TEXT.length];
  var b=REVIEW_TEXT[(hashOf(p.id)+3)%REVIEW_TEXT.length];
  return [a,b].map(function(r,i){
    var stars=i===0?Math.round(ratingOf(p)):5;
    return '<div class="review"><div class="r-head"><span>'+r[0]+' · '+r[1]+'</span>'+starsHTML(stars)+'</div>'+
      '<p>“'+r[2]+'”</p></div>';
  }).join('')+'<p style="color:var(--muted-d);font-weight:600;font-size:12.5px;margin:4px 0 0">Sample reviews for this concept storefront.</p>';
}
/* Colour variants: ONLY colours with a real photo of the same garment
   type, front and back. No CSS tint is ever applied to a photo — a tint
   recolours skin, background and shoes along with the garment. A product
   with no real variant photo offers its one real colour only. */
var VARIANTS={
 'white-tee':['white-tee','olive-tee'],'olive-tee':['olive-tee','white-tee'],
 'blue-jeans':['blue-jeans','black-jeans'],'black-jeans':['black-jeans','blue-jeans'],
 'denim-jacket':['denim-jacket','denim-zipper-jacket','embroidered-denim-jacket'],
 'denim-zipper-jacket':['denim-zipper-jacket','denim-jacket','embroidered-denim-jacket'],
 'embroidered-denim-jacket':['embroidered-denim-jacket','denim-jacket','denim-zipper-jacket'],
 'bomber-jacket':['bomber-jacket','suede-zipper-jacket'],
 'suede-zipper-jacket':['suede-zipper-jacket','bomber-jacket'],
 'oxford-shirt':['oxford-shirt','white-shirt'],
 'white-shirt':['white-shirt','oxford-shirt'],
 'chino-trouser':['chino-trouser','formal-trouser'],
 'formal-trouser':['formal-trouser','chino-trouser'],
 'shorts':['shorts','chino-shorts'],'chino-shorts':['chino-shorts','shorts'],
 'hoodie':['hoodie','crew-sweatshirt'],'crew-sweatshirt':['crew-sweatshirt','hoodie'],
 'knit-sweater':['knit-sweater','abstract-sweater'],'abstract-sweater':['abstract-sweater','knit-sweater']
};
var CITIES=[
 ['Lahore','1–2 days',199],['Karachi','2–3 days',249],['Islamabad','1–2 days',199],
 ['Rawalpindi','1–2 days',199],['Faisalabad','1–2 days',199],['Multan','2–3 days',249],
 ['Peshawar','2–4 days',299],['Quetta','3–5 days',349],['Other city','3–5 days',299]
];
function cityInfo(name){
  for(var i=0;i<CITIES.length;i++)if(CITIES[i][0]===name)return CITIES[i];
  return CITIES[CITIES.length-1];
}

var state={
  top:byId('suede-zipper-jacket'), bottom:byId('black-jeans'),
  shoe:byId('boots'), acc:byId('watch'),
  height:175, weight:70, fit:0, bag:[], category:'ALL',
  wishlist:[], compare:[], recent:[], orders:{},
  search:'', sizeF:'', colorF:'', priceF:'', sort:'featured'
};
function outfitItems(){
  var items=[state.top,state.bottom,state.shoe];
  if(state.acc)items.push(state.acc);
  return items;
}
function outfitTotal(){return outfitItems().reduce(function(a,p){return a+p.price;},0);}

/* ================= Marquee ================= */
(function(){
  var half=CATEGORIES.slice(1).map(function(w){return '<span>'+w+' <em>✦</em></span>';}).join('');
  el('marqueeTrack').innerHTML=half+half;
})();

/* ================= Category filter + product grid ================= */
function inWishlist(id){return state.wishlist.indexOf(id)>-1;}
function inCompare(id){return state.compare.indexOf(id)>-1;}
function cardHTML(p,i){
  var c=colorOf(p);
  return '<article class="card" style="--i:'+Math.min(i||0,11)+'">'+
    '<div class="ph" data-tilt><div class="tilt"><img src="'+p.img+'" alt="'+p.alt+'" loading="lazy" /></div>'+
    '<div class="badge"><span>-'+offPct(p)+'% OFF</span></div>'+
    '<div class="view3d-tag">3D View</div></div>'+
    '<div class="info"><div class="cat">'+p.cat+'</div><h3>'+p.name+'</h3>'+
    '<div class="fit">'+p.fit+'</div>'+
    '<div class="meta-line">'+starsHTML(ratingOf(p))+'<span>'+ratingOf(p).toFixed(1)+' ('+reviewCountOf(p)+')</span></div>'+
    '<div class="meta-line"><span class="color-dot" style="background:'+c[1]+'"></span><span>'+c[0]+'</span>'+stockHTML(p)+'</div>'+
    '<div class="price-line">'+priceHTML(p)+'</div></div>'+
    '<div class="actions">'+
      '<button type="button" class="add" data-add="'+p.id+'"><span>Add to Basket</span></button>'+
      '<div class="sub-actions">'+
        '<button type="button" class="sub view" data-view="'+p.id+'"><span>3D View</span></button>'+
        (p.slot?'<button type="button" class="sub" data-try="'+p.id+'"><span>Builder</span></button>':'')+
      '</div>'+
      '<div class="icon-actions">'+
        '<button type="button" class="icon-btn" data-wish="'+p.id+'" aria-pressed="'+inWishlist(p.id)+'">'+
          (inWishlist(p.id)?'♥ Saved':'♡ Wishlist')+'</button>'+
        '<button type="button" class="icon-btn" data-compare="'+p.id+'" aria-pressed="'+inCompare(p.id)+'">'+
          (inCompare(p.id)?'✓ Compare':'⇄ Compare')+'</button>'+
      '</div>'+
    '</div></article>';
}
function sizeMatches(p,f){
  if(!f)return true;
  if(f.charAt(0)==='W')return p.sizes.indexOf('Waist')>-1;
  if(f.indexOf('UK')===0)return p.cat==='FOOTWEAR';
  return p.slot==='top'||p.cat==='UNDERWEAR'||(p.cat==='ACTIVEWEAR'&&p.slot==='bottom');
}
function filteredProducts(){
  var q=state.search.trim().toLowerCase();
  var items=PRODUCTS.filter(function(p){
    if(state.category!=='ALL'&&p.cat!==state.category)return false;
    if(q&&(p.name+' '+p.cat+' '+colorOf(p)[0]+' '+p.fit).toLowerCase().indexOf(q)===-1)return false;
    if(!sizeMatches(p,state.sizeF))return false;
    if(state.colorF&&colorOf(p)[0]!==state.colorF)return false;
    if(state.priceF){
      var parts=state.priceF.split('-');
      if(p.price<+parts[0]||p.price>+parts[1])return false;
    }
    return true;
  });
  if(state.sort==='price-asc')items.sort(function(a,b){return a.price-b.price;});
  else if(state.sort==='price-desc')items.sort(function(a,b){return b.price-a.price;});
  else if(state.sort==='discount')items.sort(function(a,b){return offPct(b)-offPct(a);});
  else if(state.sort==='rating')items.sort(function(a,b){return ratingOf(b)-ratingOf(a);});
  return items;
}
function renderGrid(){
  var items=filteredProducts();
  el('grid').innerHTML=items.length?items.map(function(p,i){return cardHTML(p,i);}).join(''):
    '<div class="empty-state"><h3>No products found</h3><p>Try a different search, colour or price range — or clear the filters.</p></div>';
  el('catCount').textContent=items.length+' product'+(items.length===1?'':'s')+
    (state.category==='ALL'?' across all categories':' in '+state.category.toLowerCase())+
    (state.search?' matching “'+state.search+'”':'')+' · sale prices in PKR';
  bindTilt();
  if(typeof observeCards==='function')observeCards();
}
(function(){
  var bar=el('catBar');
  CATEGORIES.forEach(function(cat){
    var b=document.createElement('button');
    b.type='button'; b.className='cat-chip'; b.textContent=cat;
    b.setAttribute('aria-pressed',cat===state.category?'true':'false');
    b.addEventListener('click',function(){
      state.category=cat;
      bar.querySelectorAll('.cat-chip').forEach(function(x){x.setAttribute('aria-pressed','false');});
      b.setAttribute('aria-pressed','true');
      renderGrid();
    });
    bar.appendChild(b);
  });
})();


/* search / filter / sort toolbar */
(function(){
  var colors=[];
  PRODUCTS.forEach(function(p){var c=colorOf(p)[0];if(colors.indexOf(c)===-1)colors.push(c);});
  colors.sort();
  var sel=el('colorFilter');
  colors.forEach(function(c){
    var o=document.createElement('option');o.value=c;o.textContent=c;sel.appendChild(o);
  });
  el('searchIn').addEventListener('input',function(){state.search=this.value;renderGrid();syncNavSearch(false);});
  el('sizeFilter').addEventListener('change',function(){state.sizeF=this.value;renderGrid();});
  el('colorFilter').addEventListener('change',function(){state.colorF=this.value;renderGrid();});
  el('priceFilter').addEventListener('change',function(){state.priceF=this.value;renderGrid();});
  el('sortSel').addEventListener('change',function(){state.sort=this.value;renderGrid();});
  el('toolbar').addEventListener('submit',function(e){e.preventDefault();});
  el('clearFilters').addEventListener('click',function(){
    state.search='';state.sizeF='';state.colorF='';state.priceF='';state.sort='featured';
    el('searchIn').value='';el('sizeFilter').value='';el('colorFilter').value='';
    el('priceFilter').value='';el('sortSel').value='featured';syncNavSearch(false);
    renderGrid();toast('<b>Filters cleared</b> — showing the full sale');
  });
})();


/* ===== Expanding nav search: icon -> search bar, live filtering ===== */
function escapeHTML(t){return String(t).replace(/[&<>"']/g,function(c){
  return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function navSearchOpen(){return el('navSearch').classList.contains('open');}
function renderNavResults(){
  var box=el('navSearchResults'), q=state.search.trim();
  if(!navSearchOpen()){box.classList.remove('show');return;}
  if(!q){
    box.innerHTML='<div class="nsr-head"><span>Popular searches</span></div>'+
      '<div class="nsr-chips">'+['Jacket','Jeans','Polo','Sneakers','Hoodie','Watch'].map(function(w){
        return '<button type="button" data-nsr-chip="'+w+'">'+w+'</button>';}).join('')+'</div>';
    box.classList.add('show');return;
  }
  var items=filteredProducts();
  var head='<div class="nsr-head"><span><b>'+items.length+'</b> result'+(items.length===1?'':'s')+
    ' for “'+escapeHTML(q)+'”</span></div>';
  if(!items.length){
    box.innerHTML=head+'<p class="nsr-empty">No products match that search. Try “jacket”, “jeans” or clear the filters in the shop.</p>';
  }else{
    box.innerHTML=head+'<div class="nsr-list">'+items.slice(0,5).map(function(pr){
      return '<button type="button" class="nsr-item" data-nsr-view="'+pr.id+'">'+
        '<img src="'+pr.img+'" alt="" loading="lazy" />'+
        '<span><span class="n">'+pr.name+'</span><br><span class="c">'+pr.cat+' · '+colorOf(pr)[0]+
        ' · ★ '+ratingOf(pr).toFixed(1)+'</span></span>'+
        '<span class="pr">'+fmt(pr.price)+'</span></button>';
    }).join('')+'</div>'+
    '<button type="button" class="nsr-all" data-nsr-all="1">View all '+items.length+' result'+
    (items.length===1?'':'s')+' in shop ↓</button>';
  }
  box.classList.add('show');
}
function syncNavSearch(renderResults){
  var input=el('navSearchInput');
  if(input.value!==state.search)input.value=state.search;
  el('navSearch').classList.toggle('has-query',!!state.search.trim());
  if(renderResults!==false)renderNavResults();
}
function setNavSearch(open,focusInput){
  var wrap=el('navSearch'), nav=document.querySelector('.nav');
  wrap.classList.toggle('open',open);
  nav.classList.toggle('search-open',open);
  el('navSearchBtn').setAttribute('aria-expanded',open?'true':'false');
  el('navSearchBtn').setAttribute('aria-label',open?'Search products':'Open search');
  if(open){
    renderNavResults();
    if(focusInput!==false)setTimeout(function(){el('navSearchInput').focus();},reduced?0:180);
  }else{
    el('navSearchResults').classList.remove('show');
  }
}
function goToShopResults(){
  setNavSearch(false);
  el('shop').scrollIntoView({behavior:reduced?'auto':'smooth'});
}
(function(){
  var input=el('navSearchInput');
  el('navSearchBtn').addEventListener('click',function(){
    if(navSearchOpen()){input.focus();input.select();}
    else setNavSearch(true);
  });
  el('navSearchClose').addEventListener('click',function(){
    state.search='';el('searchIn').value='';renderGrid();syncNavSearch(false);
    setNavSearch(false);el('navSearchBtn').focus();
  });
  input.addEventListener('input',function(){
    state.search=this.value;el('searchIn').value=this.value;
    renderGrid();syncNavSearch(true);
  });
  input.addEventListener('keydown',function(e){
    if(e.key==='Enter'){e.preventDefault();goToShopResults();}
    else if(e.key==='Escape'){e.preventDefault();setNavSearch(false);el('navSearchBtn').focus();}
  });
  el('navSearchResults').addEventListener('click',function(e){
    var chip=e.target.closest('[data-nsr-chip]');
    if(chip){
      state.search=chip.getAttribute('data-nsr-chip');
      el('searchIn').value=state.search;renderGrid();syncNavSearch(true);
      input.focus();return;
    }
    var view=e.target.closest('[data-nsr-view]');
    if(view){setNavSearch(false);openViewer(byId(view.getAttribute('data-nsr-view')));return;}
    if(e.target.closest('[data-nsr-all]'))goToShopResults();
  });
  document.addEventListener('click',function(e){
    if(navSearchOpen()&&!e.target.closest('#navSearch'))setNavSearch(false);
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&navSearchOpen()&&document.activeElement!==input){
      setNavSearch(false);el('navSearchBtn').focus();
    }
    if(e.key==='/'&&!navSearchOpen()&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){
      e.preventDefault();setNavSearch(true);
    }
  });
})();

/* wishlist / recently viewed / compare panels */
function miniHTML(p,actions){
  return '<div class="mini"><img src="'+p.img+'" alt="'+p.alt+'" loading="lazy" />'+
    '<div class="m-info"><span class="m-name">'+p.name+'</span>'+
    '<span class="m-price">'+fmt(p.price)+' <s style="color:var(--muted-l);font-size:12px">'+fmt(p.was)+'</s></span>'+
    '<span>'+starsHTML(ratingOf(p))+'</span></div>'+
    '<div class="m-actions">'+actions+'</div></div>';
}
function renderWishlist(){
  el('wishCount').textContent=state.wishlist.length;
  var row=el('wishlistRow');
  if(!state.wishlist.length){
    row.innerHTML='<p class="panel-sub" style="margin:0">Nothing saved yet — tap ♡ Wishlist on any product above.</p>';
    return;
  }
  row.innerHTML=state.wishlist.map(function(id){
    var p=byId(id);
    return miniHTML(p,'<button type="button" data-add="'+p.id+'">Add to Basket</button>'+
      '<button type="button" data-wish="'+p.id+'">Remove</button>');
  }).join('');
}
function renderRecent(){
  var panel=el('recentPanel');
  panel.hidden=!state.recent.length;
  el('recentRow').innerHTML=state.recent.map(function(id){
    var p=byId(id);
    return miniHTML(p,'<button type="button" data-view="'+p.id+'">3D View</button>'+
      '<button type="button" data-add="'+p.id+'">Add</button>');
  }).join('');
}
function compareColHTML(p,other){
  function row(label,val,win){
    return '<div class="spec-row"><span>'+label+'</span><b class="'+(win?'win':'')+'">'+val+'</b></div>';
  }
  return '<div class="compare-col"><img src="'+p.img+'" alt="'+p.alt+'" /><div class="c-body">'+
    '<h4>'+p.name+'</h4>'+
    row('Sale price',fmt(p.price),p.price<other.price)+
    row('Was',fmt(p.was),false)+
    row('Discount','-'+offPct(p)+'%',offPct(p)>offPct(other))+
    row('Rating',ratingOf(p).toFixed(1)+' ★ ('+reviewCountOf(p)+' reviews)',ratingOf(p)>ratingOf(other))+
    row('Colour',colorOf(p)[0],false)+
    row('Fit',p.fit,false)+
    row('Fabric',p.fabric,false)+
    row('Sizes',p.sizes,false)+
    row('Stock',stockOf(p)<=5?'Only '+stockOf(p)+' left':'In stock',stockOf(p)>stockOf(other))+
    '<div class="compare-actions"><button type="button" data-add="'+p.id+'">Add to Basket</button>'+
    '<button type="button" class="ghost" data-view="'+p.id+'">3D View</button>'+
    '<button type="button" class="ghost" data-compare="'+p.id+'">Remove</button></div>'+
    '</div></div>';
}
function renderCompare(){
  var panel=el('comparePanel');
  panel.hidden=!state.compare.length;
  if(state.compare.length===1){
    var p=byId(state.compare[0]);
    el('compareSub').innerHTML='<b>'+p.name+'</b> selected — now tap Compare on one more product.';
    el('compareGrid').innerHTML=miniHTML(p,'<button type="button" data-compare="'+p.id+'">Remove</button>');
  }else if(state.compare.length===2){
    el('compareSub').textContent='Red marks the better value in each row.';
    el('compareGrid').innerHTML=compareColHTML(byId(state.compare[0]),byId(state.compare[1]))+
      compareColHTML(byId(state.compare[1]),byId(state.compare[0]));
  }
}
function toggleWishlist(p){
  var i=state.wishlist.indexOf(p.id);
  if(i>-1){state.wishlist.splice(i,1);toast('<b>'+p.name+'</b> removed from wishlist');}
  else{state.wishlist.push(p.id);toast('<b>'+p.name+'</b> saved to your wishlist ♥');}
  renderWishlist();renderGrid();
}
function toggleCompare(p){
  var i=state.compare.indexOf(p.id);
  if(i>-1){state.compare.splice(i,1);}
  else{
    if(state.compare.length>=2)state.compare.shift();
    state.compare.push(p.id);
    toast(state.compare.length===2?'<b>Comparing</b> '+byId(state.compare[0]).name+' vs '+p.name:
      '<b>'+p.name+'</b> added — pick one more to compare');
  }
  renderCompare();renderGrid();
  if(state.compare.length===2)el('comparePanel').scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest'});
}
el('wishBtn').addEventListener('click',function(){
  el('wishlistPanel').scrollIntoView({behavior:reduced?'auto':'smooth'});
});

/* card 3D tilt on hover (fine pointers) */
var finePointer=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function bindTilt(){
  if(!finePointer||reduced)return;
  document.querySelectorAll('[data-tilt]').forEach(function(ph){
    var tilt=ph.querySelector('.tilt'), queued=false, lastEvent=null;
    ph.addEventListener('pointermove',function(e){
      lastEvent=e;
      if(queued)return;
      queued=true;
      window.requestAnimationFrame(function(){
        queued=false;
        if(!lastEvent)return;
        var r=ph.getBoundingClientRect();
        var x=(lastEvent.clientX-r.left)/r.width-0.5, y=(lastEvent.clientY-r.top)/r.height-0.5;
        tilt.style.transition='transform .18s ease-out';
        tilt.style.transform='rotateY('+(x*15)+'deg) rotateX('+(-y*11)+'deg) translateY(-3px) scale(1.03)';
      });
    });
    ph.addEventListener('pointerleave',function(){
      lastEvent=null;
      tilt.style.transition='transform .55s cubic-bezier(.22,.9,.26,1)';
      tilt.style.transform='';
    });
  });
}

/* ================= 3D product viewer ================= */
/* Real backside photo per product, matched to the front colour:
   [image, fit class]. No filter is applied to any photo. Clicking Back View flips to
   the genuine back of the piece — jacket back panel, jeans back pockets,
   sunglasses temples, watch caseback, shoe heels, backpack straps. */
var BACKS={
 'embroidered-denim-jacket':['assets/embroidered-denim-jacket-back.jpg',''],
 'denim-zipper-jacket':['assets/denim-zipper-jacket-back.jpg',''],
 'suede-zipper-jacket':['assets/suede-zipper-jacket-back.jpg',''],
 'denim-jacket':['assets/embroidered-denim-jacket-back.jpg',''],
 'bomber-jacket':['assets/bomber-jacket-back.jpg','mid'],
 'abstract-sweater':['assets/abstract-sweater-back.jpg',''],
 'knit-sweater':['assets/knit-sweater-back.jpg',''],
 'crew-sweatshirt':['assets/crew-sweatshirt-back.jpg',''],
 'hoodie':['assets/hoodie-back.jpg',''],
 'oxford-shirt':['assets/oxford-shirt-back.jpg',''],
 'white-shirt':['assets/white-shirt-back.jpg',''],
 'polo-shirt':['assets/polo-shirt-back.jpg',''],
 'white-tee':['assets/white-tee-back.jpg',''],
 'olive-tee':['assets/olive-tee-back.jpg',''],
 'kurta':['assets/kurta-back.jpg',''],
 'shorts':['assets/shorts-back.jpg',''],
 'chino-shorts':['assets/chino-shorts-back.jpg',''],
 'blue-jeans':['assets/blue-jeans-back.jpg',''],
 'black-jeans':['assets/black-jeans-back.jpg',''],
 'chino-trouser':['assets/chino-trouser-back.jpg',''],
 'formal-trouser':['assets/formal-trouser-back.jpg','mid'],
 'track-jacket':['assets/track-jacket-back.jpg',''],
 'jogger':['assets/jogger-back.jpg','bottom'],
 'white-sneakers':['assets/white-sneakers-back.jpg','contain'],
 'running-shoes':['assets/running-shoes-back.jpg','contain'],
 'loafers':['assets/loafers-back.jpg','contain'],
 'boots':['assets/boots-back.jpg','mid'],
 'boxer-briefs':['assets/boxer-briefs-back.jpg','mid'],
 'fragrance':['assets/fragrance-back.jpg','contain'],
 'cap':['assets/cap-back.jpg','mid'],
 'belt':['assets/belt-back.jpg','contain'],
 'watch':['assets/watch-back.jpg','contain-dark'],
 'sunglasses':['assets/sunglasses-back.jpg','contain'],
 'wallet':['assets/wallet-back.jpg','mid'],
 'backpack':['assets/backpack-back.jpg','mid'],
 'beanie':['assets/beanie-back.jpg','mid']
};
function backFor(p){ return BACKS[p.id]||[p.img,'mid']; }
var viewer={product:null, back:false, rotY:0, zoom:1, dragging:false, lastX:0, size:null, look:[],
  idle:0, idleY:0, hovering:false, idleRaf:0, idlePhase:0, idleLast:0, transitionUntil:0};
function applyViewerTransform(){
  var base=viewer.back?180:0;
  el('flipCard').style.transform='translateY('+viewer.idleY.toFixed(1)+'px) rotateY('+
    (base+viewer.rotY+viewer.idle).toFixed(2)+'deg) scale('+viewer.zoom+')';
}
/* Gentle idle sway/float in the viewer; pauses while dragging or hovering
   the stage, stops entirely when the viewer closes or motion is reduced. */
function viewerIdleLoop(ts){
  viewer.idleRaf=0;
  if(reduced||!el('viewer').classList.contains('open'))return;
  var dt=viewer.idleLast?Math.min(50,ts-viewer.idleLast):16;
  viewer.idleLast=ts;
  /* Never fight a flip/rotate/zoom transition: idle resumes after it. */
  if(!viewer.dragging&&!viewer.hovering&&!document.hidden&&ts>=viewer.transitionUntil){
    viewer.idlePhase+=dt/1000;
    viewer.idle=Math.sin(viewer.idlePhase*0.55)*7;
    viewer.idleY=Math.sin(viewer.idlePhase*0.9)*5;
    el('flipCard').style.transition='none';
    applyViewerTransform();
  }
  viewer.idleRaf=window.requestAnimationFrame(viewerIdleLoop);
}
function startViewerIdle(){
  if(reduced||viewer.idleRaf)return;
  viewer.idleLast=0;
  viewer.idleRaf=window.requestAnimationFrame(viewerIdleLoop);
}
function stopViewerIdle(){
  if(viewer.idleRaf)window.cancelAnimationFrame(viewer.idleRaf);
  viewer.idleRaf=0; viewer.idle=0; viewer.idleY=0; viewer.idlePhase=0; viewer.idleLast=0;
}
function setViewerSide(back){
  viewer.back=back; viewer.rotY=0;
  el('viewFront').setAttribute('aria-pressed',back?'false':'true');
  el('viewBack').setAttribute('aria-pressed',back?'true':'false');
  el('flipCard').style.transition=reduced?'none':'transform .7s cubic-bezier(.22,.9,.26,1)';
  viewer.transitionUntil=performance.now()+(reduced?0:720);
  applyViewerTransform();
}

function sizeOptionsFor(p){
  if(p.cat==='FOOTWEAR')return ['UK 7','UK 8','UK 9','UK 10','UK 11'];
  if(p.sizes.indexOf('Waist')>-1)return ['Waist 30','Waist 32','Waist 34','Waist 36','Waist 38'];
  if(p.cat==='UNDERWEAR')return ['S','M','L','XL'];
  if(p.slot==='top'||p.cat==='ACTIVEWEAR')return ['S','M','L','XL','XXL'];
  return [p.sizes||'One size'];
}
function recommendedSizeFor(p){
  var info=sizeInfo();
  if(p.cat==='FOOTWEAR')return 'UK '+el('shoeSize').value;
  if(p.sizes.indexOf('Waist')>-1){
    var opts=[30,32,34,36,38],best=opts[0];
    opts.forEach(function(w){if(Math.abs(w-info.waist)<Math.abs(best-info.waist))best=w;});
    return 'Waist '+best;
  }
  if(p.slot==='top'||p.cat==='ACTIVEWEAR'||p.cat==='UNDERWEAR')return info.size;
  return null;
}
function sizeGuideHTML(p){
  var rec=recommendedSizeFor(p),rows='';
  if(p.cat==='FOOTWEAR'){
    rows=[['UK 7','25.4 cm'],['UK 8','26.0 cm'],['UK 9','27.1 cm'],['UK 10','27.8 cm'],['UK 11','28.3 cm']]
      .map(function(r){return '<tr class="'+(r[0]===rec?'rec-row':'')+'"><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>';}).join('');
    return '<table class="guide-table"><tr><th>Size</th><th>Foot length</th></tr>'+rows+'</table>';
  }
  if(p.sizes.indexOf('Waist')>-1){
    rows=[30,32,34,36,38].map(function(w){
      return '<tr class="'+('Waist '+w===rec?'rec-row':'')+'"><td>Waist '+w+'</td><td>'+(w+2)+' in hip</td><td>32 in length</td></tr>';
    }).join('');
    return '<table class="guide-table"><tr><th>Size</th><th>Hip</th><th>Length</th></tr>'+rows+'</table>';
  }
  if(p.slot==='top'||p.cat==='ACTIVEWEAR'||p.cat==='UNDERWEAR'){
    rows=[['S','36–38 in','27 in'],['M','38–40 in','28 in'],['L','40–42 in','29 in'],['XL','42–44 in','30 in'],['XXL','44–46 in','31 in']]
      .map(function(r){return '<tr class="'+(r[0]===rec?'rec-row':'')+'"><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>';}).join('');
    return '<table class="guide-table"><tr><th>Size</th><th>Chest</th><th>Length</th></tr>'+rows+'</table>';
  }
  return '<p style="color:var(--muted-d);font-weight:600;margin:0">One size fits most — no size guide needed for this item.</p>';
}
function lookFor(p){
  var formal=['oxford-shirt','white-shirt','kurta','formal-trouser','loafers'].indexOf(p.id)>-1;
  var winter=['suede-zipper-jacket','bomber-jacket','denim-jacket','denim-zipper-jacket','embroidered-denim-jacket','hoodie','knit-sweater','abstract-sweater','boots'].indexOf(p.id)>-1;
  var summer=['polo-shirt','white-tee','olive-tee','shorts','chino-shorts','sunglasses','cap'].indexOf(p.id)>-1;
  var top=formal?'oxford-shirt':winter?'suede-zipper-jacket':summer?'polo-shirt':'white-tee';
  var bottom=formal?'formal-trouser':summer?'chino-shorts':'black-jeans';
  var shoe=formal?'loafers':winter?'boots':'white-sneakers';
  var acc=formal?'belt':summer?'sunglasses':'watch';
  var ids={top:top,bottom:bottom,shoe:shoe,acc:acc};
  var order=['top','bottom','shoe','acc'];
  var look=[];
  order.forEach(function(slot){
    if(p.slot===slot)return;
    var item=byId(ids[slot]);
    if(item&&item.id!==p.id)look.push(item);
  });
  return look.slice(0,3);
}
function renderViewerExtras(p){
  el('viewerMeta').innerHTML=starsHTML(ratingOf(p))+'<span>'+ratingOf(p).toFixed(1)+
    ' · '+reviewCountOf(p)+' reviews</span>'+stockHTML(p)+
    '<span class="color-dot" style="background:'+colorOf(p)[1]+'"></span><span>'+colorOf(p)[0]+'</span>';
  /* Colour swatches: every swatch is a real photo of that colour, front
     and back, with natural skin and background. Products without a real
     variant photo show their single real colour — never a fake tint. */
  var vids=VARIANTS[p.id];
  var box=el('variantSwatches');box.innerHTML='';
  if(vids&&vids.length>1){
    el('variantHeading').innerHTML='Similar styles in <em>other colours</em>';
    el('variantNote').textContent='This piece comes in '+colorOf(p)[0]+' only. Each swatch is a real photo of a similar style in that colour — tapping it opens that product at its own price, with its own front and back photos.';
    vids.forEach(function(id){
      var v=byId(id),c=colorOf(v);
      var b=document.createElement('button');
      b.type='button';b.className='swatch';
      b.setAttribute('aria-pressed',id===p.id?'true':'false');
      b.setAttribute('aria-label','Colour '+c[0]+' — '+v.name);
      b.innerHTML='<i style="background:'+c[1]+'"></i><span>'+c[0]+'</span>';
      /* keep the current side: changing colour on the back stays on the back,
         and the back photo is that colour's own back photo */
      b.addEventListener('click',function(){ if(id!==p.id)openViewer(v,true); });
      box.appendChild(b);
    });
  }else{
    el('variantHeading').innerHTML='Colour: <em>'+colorOf(p)[0]+'</em>';
    el('variantNote').textContent='Only this colour in the sale — the front photo shows the exact colour, and the back photo is a representative view of the style.';
    var ob=document.createElement('button');
    ob.type='button';ob.className='swatch';
    ob.setAttribute('aria-pressed','true');
    ob.setAttribute('aria-label','Colour '+colorOf(p)[0]+' — the only colour for '+p.name);
    ob.innerHTML='<i style="background:'+colorOf(p)[1]+'"></i><span>'+colorOf(p)[0]+'</span>';
    box.appendChild(ob);
  }
  /* sizes + guide */
  var rec=recommendedSizeFor(p);
  viewer.size=rec||sizeOptionsFor(p)[0];
  var sbox=el('viewerSizes');sbox.innerHTML='';
  sizeOptionsFor(p).forEach(function(sz){
    var b=document.createElement('button');
    b.type='button';b.className='size-btn'+(sz===rec?' rec':'');
    b.textContent=sz;
    b.setAttribute('aria-pressed',sz===viewer.size?'true':'false');
    b.addEventListener('click',function(){
      viewer.size=sz;
      sbox.querySelectorAll('.size-btn').forEach(function(x){x.setAttribute('aria-pressed','false');});
      b.setAttribute('aria-pressed','true');
    });
    sbox.appendChild(b);
  });
  var info=sizeInfo();
  el('recNote').textContent=rec?
    '★ Recommended for you: '+rec+' (from Size Finder — '+state.height+' cm, '+state.weight+' kg). Highlighted in the guide below.':
    'Your Size Finder size is '+info.size+' top · '+info.waist+' in waist.';
  el('sizeGuide').innerHTML=sizeGuideHTML(p);
  /* complete the look */
  viewer.look=lookFor(p);
  el('lookGrid').innerHTML=viewer.look.map(function(item){
    return '<button type="button" class="look-item" data-view="'+item.id+'" aria-label="View '+item.name+' in 3D">'+
      '<img src="'+item.img+'" alt="'+item.alt+'" /><span class="l-name">'+item.name+'</span>'+
      '<span class="l-price">'+fmt(item.price)+' · -'+offPct(item)+'%</span></button>';
  }).join('');
  var total=p.price+viewer.look.reduce(function(a,x){return a+x.price;},0);
  el('lookTotal').textContent=fmt(total);
  /* reviews */
  el('viewerReviews').innerHTML=reviewsFor(p);
}

function openViewer(p,keepSide){
  viewer.product=p; viewer.back=keepSide?viewer.back:false; viewer.rotY=0; viewer.zoom=1;
  el('zoomRange').value=100;
  el('viewerCat').textContent=p.cat;
  el('viewerName').textContent=p.name;
  el('viewerFit').textContent=p.fit;
  el('viewerPrice').innerHTML=priceHTML(p);
  el('viewerDesc').textContent=p.desc;
  el('viewerWord').textContent=p.cat;
  var img=el('viewerImg'); img.src=p.img; img.alt=p.alt;
  var bk=backFor(p);
  el('viewerBack').innerHTML=
    '<img class="back-img '+bk[1]+'" id="viewerBackImg" src="'+bk[0]+'" '+
      'alt="Back view of '+p.name+' in '+colorOf(p)[0]+'" />'+
    '<div class="back-info">'+
    '<div class="b-cat">'+p.cat+' · Back View · '+colorOf(p)[0]+'</div>'+
    '<h3>'+p.name+'</h3>'+
    '<div class="b-rows">'+
      '<div><span>Colour</span><b id="backColour">'+colorOf(p)[0]+'</b></div>'+
      '<div><span>Fit</span><b>'+p.fit+'</b></div>'+
      '<div><span>Sale Price</span><b>'+fmt(p.price)+' (-'+offPct(p)+'%)</b></div>'+
    '</div>'+
    '<div class="b-note">Representative back photo of this style — the shade may vary slightly from the front.</div>'+
    '</div>';
  el('viewerTry').style.display=p.slot?'':'none';
  renderViewerExtras(p);
  state.recent=[p.id].concat(state.recent.filter(function(id){return id!==p.id;})).slice(0,6);
  renderRecent();
  viewer.idle=0; viewer.idleY=0; viewer.idlePhase=0;
  setViewerSide(viewer.back);
  el('viewer').classList.add('open');
  document.body.style.overflow='hidden';
  el('viewerClose').focus();
  startViewerIdle();
}
function closeViewer(){
  stopViewerIdle();
  el('viewer').classList.remove('open');
  document.body.style.overflow='';
}
el('viewerClose').addEventListener('click',closeViewer);
el('viewer').addEventListener('click',function(e){ if(e.target===this)closeViewer(); });
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&el('viewer').classList.contains('open'))closeViewer();
});
el('viewFront').addEventListener('click',function(){ setViewerSide(false); });
el('viewBack').addEventListener('click',function(){ setViewerSide(true); });
el('rotLeft').addEventListener('click',function(){
  el('flipCard').style.transition=reduced?'none':'transform .5s cubic-bezier(.22,.9,.26,1)';
  viewer.transitionUntil=performance.now()+(reduced?0:520);
  viewer.rotY=Math.max(-60,viewer.rotY-24); applyViewerTransform();
});
el('rotRight').addEventListener('click',function(){
  el('flipCard').style.transition=reduced?'none':'transform .5s cubic-bezier(.22,.9,.26,1)';
  viewer.transitionUntil=performance.now()+(reduced?0:520);
  viewer.rotY=Math.min(60,viewer.rotY+24); applyViewerTransform();
});
function setZoom(v){
  viewer.zoom=Math.max(1,Math.min(2.2,v));
  el('zoomRange').value=Math.round(viewer.zoom*100);
  el('flipCard').style.transition=reduced?'none':'transform .35s cubic-bezier(.22,.9,.26,1)';
  viewer.transitionUntil=performance.now()+(reduced?0:370);
  applyViewerTransform();
}
el('zoomRange').addEventListener('input',function(){ setZoom(this.value/100); });
el('zoomIn').addEventListener('click',function(){ setZoom(viewer.zoom+0.2); });
el('zoomOut').addEventListener('click',function(){ setZoom(viewer.zoom-0.2); });
/* drag to rotate */
(function(){
  var stage=el('viewerStage');
  stage.addEventListener('pointerdown',function(e){
    viewer.dragging=true; viewer.lastX=e.clientX;
    el('flipCard').style.transition='none';
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove',function(e){
    if(!viewer.dragging)return;
    var dx=e.clientX-viewer.lastX; viewer.lastX=e.clientX;
    viewer.rotY=Math.max(-70,Math.min(70,viewer.rotY+dx*0.45));
    applyViewerTransform();
  });
  function up(){
    if(!viewer.dragging)return;
    viewer.dragging=false;
    el('flipCard').style.transition=reduced?'none':'transform .55s cubic-bezier(.22,.9,.26,1)';
    viewer.transitionUntil=performance.now()+(reduced?0:570);
    if(Math.abs(viewer.rotY)>52){ setViewerSide(!viewer.back); }
    else{ viewer.rotY=0; applyViewerTransform(); }
  }
  stage.addEventListener('pointerup',up);
  stage.addEventListener('pointercancel',up);
  stage.addEventListener('pointerenter',function(){ viewer.hovering=true; });
  stage.addEventListener('pointerleave',function(){ viewer.hovering=false; });
})();
el('viewerAdd').addEventListener('click',function(){
  if(!viewer.product)return;
  addToBag(viewer.product,viewer.size);
  toast('<b>'+viewer.product.name+'</b> ('+viewer.size+') added to your basket');
});
el('addLookBtn').addEventListener('click',function(){
  if(!viewer.product)return;
  addToBag(viewer.product,viewer.size);
  viewer.look.forEach(function(item){addToBag(item);});
  var total=viewer.product.price+viewer.look.reduce(function(a,x){return a+x.price;},0);
  toast('<b>Whole look added</b> — '+(viewer.look.length+1)+' pieces, '+fmt(total));
});
el('viewerTry').addEventListener('click',function(){
  if(!viewer.product||!viewer.product.slot)return;
  state[viewer.product.slot]=viewer.product;
  clearPresets(); refreshBuilder(viewer.product.slot);
  closeViewer();
  el('builder').scrollIntoView({behavior:reduced?'auto':'smooth'});
  toast('<b>'+viewer.product.name+'</b> is on the builder board');
});

/* ================= Builder ================= */
function sizeInfo(){
  var chest=76+(state.weight-50)*0.62+(state.height-165)*0.18;
  var idx=chest<90?0:chest<97?1:chest<104?2:chest<112?3:4;
  idx=Math.max(0,Math.min(4,idx+state.fit));
  var waist=Math.max(28,Math.min(40,Math.round(26+(state.weight-45)*0.17)));
  return {size:['S','M','L','XL','XXL'][idx], waist:waist};
}
function sizeLabelFor(p){
  var info=sizeInfo();
  if(p.slot==='top')return 'Size '+info.size;
  if(p.slot==='bottom')return p.cat==='ACTIVEWEAR'?'Size '+info.size:'Waist '+info.waist+' in';
  if(p.slot==='shoe')return 'UK '+el('shoeSize').value;
  return p.sizes||'One size';
}
function renderThumbs(containerId,slot){
  var box=el(containerId); box.innerHTML='';
  slotItems(slot).forEach(function(p){
    var selected=!!(state[slot]&&state[slot].id===p.id);
    var b=document.createElement('button');
    b.type='button'; b.className='thumb';
    b.setAttribute('aria-pressed',selected?'true':'false');
    /* The accessory is optional: tapping the selected one again removes it,
       so every card in the grid stays a real product. */
    b.setAttribute('aria-label',(selected&&slot==='acc'?'Remove ':'Choose ')+(p.short||p.name)+', '+fmt(p.price));
    b.innerHTML='<img src="'+p.img+'" alt="" loading="lazy" /><span class="n">'+(p.short||p.name)+'</span><span class="p">'+fmt(p.price)+'</span>';
    b.addEventListener('click',function(){
      state[slot]=(slot==='acc'&&state.acc&&state.acc.id===p.id)?null:p;
      refreshBuilder(slot); clearPresets();
    });
    box.appendChild(b);
  });
}
function setBoardImg(id,p){
  var img=el(id);
  if(!p){ img.classList.add('hide'); return; }
  img.classList.remove('hide');
  if(img.getAttribute('src')!==p.img){
    img.src=p.img; img.alt=p.alt;
    img.classList.remove('pop'); void img.offsetWidth; img.classList.add('pop');
    setTimeout(function(){ img.classList.remove('pop'); },480);
  }
}
function refreshBuilder(){
  renderThumbs('topThumbs','top');
  renderThumbs('bottomThumbs','bottom');
  renderThumbs('shoeThumbs','shoe');
  renderThumbs('accThumbs','acc');
  setBoardImg('boardTop',state.top);
  setBoardImg('boardBottom',state.bottom);
  setBoardImg('boardShoes',state.shoe);
  setBoardImg('boardAcc',state.acc);
  el('topPicked').innerHTML='<b>'+state.top.name+'</b> · '+fmt(state.top.price);
  el('bottomPicked').innerHTML='<b>'+state.bottom.name+'</b> · '+fmt(state.bottom.price);
  el('shoePicked').innerHTML='<b>'+state.shoe.name+'</b> · '+fmt(state.shoe.price);
  el('accPicked').innerHTML=state.acc?'<b>'+state.acc.name+'</b> · '+fmt(state.acc.price):'None selected';
  el('sumRows').innerHTML=outfitItems().map(function(p){
    return '<div class="sum-row"><span>'+p.name+' <span style="color:var(--muted-d)">· '+sizeLabelFor(p)+'</span></span>'+
      '<span class="r">'+fmt(p.price)+'</span></div>';
  }).join('');
  el('sumTotal').textContent=fmt(outfitTotal());
  el('boardTotal').textContent=fmt(outfitTotal());
  el('miniTotal').textContent=fmt(outfitTotal());
  var wasTotal=outfitItems().reduce(function(a,p){return a+p.was;},0);
  el('sumSaved').textContent='You save '+fmt(wasTotal-outfitTotal())+' on sale prices';
  el('deliveryHint').innerHTML=outfitTotal()>=10000?
    '<b>Free delivery unlocked</b> — this outfit is over PKR 10,000. Cash on Delivery available.':
    'Add <b>'+fmt(10000-outfitTotal())+'</b> more to unlock free delivery (orders over PKR 10,000).';
  var info=sizeInfo();
  el('sizeHint').textContent='★ Your size: '+info.size+' top · '+info.waist+' in waist';
  el('chipShoe').textContent='UK '+el('shoeSize').value;
  el('builderSizeTip').textContent='Based on your height and weight, your size is '+info.size+
    ' on top with a '+info.waist+' inch waist and UK '+el('shoeSize').value+
    ' shoes. The builder summary already uses these sizes — adjust them any time in the Size Finder.';
}
var PRESETS=[
 {label:'Everyday Casual', pick:{top:'white-tee',bottom:'blue-jeans',shoe:'white-sneakers',acc:'cap'},
  note:'<b>Everyday casual, sorted.</b> Essential white tee, indigo slim jeans, court sneakers and the navy cap — the combination that never misses.'},
 {label:'Office Formal', pick:{top:'oxford-shirt',bottom:'formal-trouser',shoe:'loafers',acc:'belt'},
  note:'<b>Office look ready.</b> Sky oxford shirt, charcoal formal trouser, brown loafers and a matching leather belt.'},
 {label:'Eid / Festive', pick:{top:'kurta',bottom:'chino-trouser',shoe:'loafers',acc:'watch'},
  note:'<b>Eid look ready.</b> Cream kurta with khaki chinos, loafers and the steel watch — clean, respectful, and comfortable all day.'},
 {label:'Winter Sale Look', pick:{top:'suede-zipper-jacket',bottom:'black-jeans',shoe:'boots',acc:'fragrance'},
  note:'<b>Winter sale look ready.</b> The suede zipper jacket at -30%, black jeans, tan leather boots and the Noir parfum to finish.'},
 {label:'Summer Fresh', pick:{top:'polo-shirt',bottom:'chino-shorts',shoe:'running-shoes',acc:'sunglasses'},
  note:'<b>Summer look ready.</b> Navy polo, blue chino shorts, velocity runners and wayfarers — built for heat, styled for the street.'}
];
function clearPresets(){
  el('presets').querySelectorAll('.preset[data-preset]').forEach(function(x){
    x.setAttribute('aria-pressed','false');
  });
}
(function(){
  var box=el('presets');
  PRESETS.forEach(function(preset,i){
    var b=document.createElement('button');
    b.type='button'; b.className='preset'; b.textContent=preset.label;
    b.setAttribute('data-preset',i); b.setAttribute('aria-pressed','false');
    b.addEventListener('click',function(){
      clearPresets(); b.setAttribute('aria-pressed','true');
      state.top=byId(preset.pick.top); state.bottom=byId(preset.pick.bottom);
      state.shoe=byId(preset.pick.shoe); state.acc=byId(preset.pick.acc);
      var note=el('stylistNote'); note.innerHTML=preset.note; note.classList.add('show');
      refreshBuilder();
    });
    box.appendChild(b);
  });
  var sh=document.createElement('button');
  sh.type='button'; sh.className='preset shuffle'; sh.textContent='Surprise Me';
  sh.addEventListener('click',function(){
    function rnd(list){return list[Math.floor(Math.random()*list.length)];}
    state.top=rnd(slotItems('top')); state.bottom=rnd(slotItems('bottom'));
    state.shoe=rnd(slotItems('shoe')); state.acc=rnd(slotItems('acc'));
    clearPresets();
    var note=el('stylistNote');
    note.innerHTML='<b>Surprise outfit built.</b> '+state.top.name+', '+state.bottom.name+', '+
      state.shoe.name+' and the '+state.acc.name.toLowerCase()+'. Love it? Add the full outfit to your basket.';
    note.classList.add('show');
    refreshBuilder();
  });
  box.appendChild(sh);
})();
el('shoeSize').addEventListener('change',refreshBuilder);

/* ================= Size finder ================= */
function renderSize(){
  var feet=Math.floor(state.height/30.48);
  var inches=Math.round(state.height/2.54-feet*12);
  if(inches===12){feet++;inches=0;}
  el('heightOut').textContent=state.height+' cm ('+feet+'′'+inches+'″)';
  el('weightOut').textContent=state.weight+' kg';
  var info=sizeInfo();
  el('sizeBadge').textContent=info.size;
  el('chipTop').textContent=info.size;
  el('chipWaist').textContent=info.waist+' in';
  var fitName=state.fit<0?'slim':state.fit>0?'loose':'regular';
  el('sizeText').innerHTML='Your size is <b>'+info.size+'</b> in a '+fitName+' fit. '+
    'Jeans and trousers: look for a <b>'+info.waist+' inch waist</b>. '+
    'The builder summary already uses these sizes.';
}
el('heightIn').addEventListener('input',function(){
  state.height=+this.value; renderSize(); refreshBuilder();
});
el('weightIn').addEventListener('input',function(){
  state.weight=+this.value; renderSize(); refreshBuilder();
});
el('fitBtns').querySelectorAll('button').forEach(function(b){
  b.addEventListener('click',function(){
    el('fitBtns').querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed','false');});
    b.setAttribute('aria-pressed','true');
    state.fit=+b.getAttribute('data-fit'); renderSize(); refreshBuilder();
  });
});

/* ================= Basket ================= */
var toastTimer=null;
function toast(html){
  var t=el('toast'); t.innerHTML=html; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){ t.classList.remove('show'); },2600);
}
function addToBag(p,sizeOverride){
  state.bag.push({id:p.id,name:p.name,img:p.img,alt:p.alt,price:p.price,was:p.was,
    size:sizeOverride||sizeLabelFor(p)});
  renderBag();
}
function renderBag(){
  el('bagCount').textContent=state.bag.length;
  var box=el('bagItems');
  if(!state.bag.length){
    box.innerHTML='<div><p class="bag-empty">Your basket is empty. Add a jacket from the sale, build a complete outfit above and add it in one tap — or start with a sale favourite:</p>'+
      '<div class="bag-suggest">'+
      ['suede-zipper-jacket','white-sneakers','watch'].map(function(id){
        var p=byId(id);
        return miniHTML(p,'<button type="button" data-add="'+p.id+'">Add to Basket</button>'+
          '<button type="button" data-view="'+p.id+'">3D View</button>');
      }).join('')+'</div></div>';
  }else{
    box.innerHTML='';
    state.bag.forEach(function(entry,i){
      var d=document.createElement('div'); d.className='bag-item';
      d.innerHTML='<img src="'+entry.img+'" alt="'+entry.alt+'" />'+
        '<div><div class="n">'+entry.name+'</div><div class="s">'+entry.size+
        ' · <s>'+fmt(entry.was)+'</s></div></div>'+
        '<div class="r"><div class="pr">'+fmt(entry.price)+'</div>'+
        '<button type="button" class="rm">Remove</button></div>';
      d.querySelector('.rm').addEventListener('click',function(){
        state.bag.splice(i,1); renderBag();
      });
      box.appendChild(d);
    });
  }
  var total=state.bag.reduce(function(a,e){return a+e.price;},0);
  var wasTotal=state.bag.reduce(function(a,e){return a+e.was;},0);
  el('bagTotal').textContent=fmt(total);
  el('bagSaved').textContent=state.bag.length?
    'You save '+fmt(wasTotal-total)+' on sale prices (was '+fmt(wasTotal)+').':'';
  var btn=el('checkoutBtn');
  btn.disabled=!state.bag.length;
  btn.innerHTML='<span>'+(state.bag.length?'Checkout · '+fmt(total):'Checkout')+'</span>';
  if(el('checkoutForm').classList.contains('show'))renderCoSummary();
}
function addFullOutfit(){
  outfitItems().forEach(addToBag);
  toast('<b>Full outfit added</b> — '+outfitItems().length+' pieces, '+fmt(outfitTotal()));
  el('bag').scrollIntoView({behavior:reduced?'auto':'smooth'});
}
el('addOutfitBtn').addEventListener('click',addFullOutfit);
el('addOutfitBtn2').addEventListener('click',addFullOutfit);
el('addOutfitBtn3').addEventListener('click',addFullOutfit);
el('heroAdd').addEventListener('click',function(){
  addToBag(byId('suede-zipper-jacket'));
  toast('<b>Suede Zipper Jacket</b> added to your basket');
});
el('heroView').addEventListener('click',function(){ openViewer(byId('suede-zipper-jacket')); });
el('bagBtn').addEventListener('click',function(){
  el('bag').scrollIntoView({behavior:reduced?'auto':'smooth'});
});

/* ================= Checkout (frontend demo) + tracking ================= */
function bagTotals(){
  var total=state.bag.reduce(function(a,e){return a+e.price;},0);
  var was=state.bag.reduce(function(a,e){return a+e.was;},0);
  return {total:total,was:was};
}
function deliveryFee(){
  var t=bagTotals();
  if(!state.bag.length||t.total>=10000)return 0;
  return cityInfo(el('coCity').value)[2];
}
var PAY_METHODS={
  cod:{label:'Cash on Delivery',verb:'Place Order',status:'Pay in cash on delivery'},
  card:{label:'Debit / Credit Card',verb:'Pay',status:'Payment successful (demo)'},
  easypaisa:{label:'EasyPaisa',verb:'Pay with EasyPaisa',status:'Payment successful (demo)'},
  jazzcash:{label:'JazzCash',verb:'Pay with JazzCash',status:'Payment successful (demo)'},
  bank:{label:'Bank Transfer',verb:'Place Order',status:'Awaiting bank transfer (demo)'}
};
var payProcessing=false;
function selectedPay(){
  var r=document.querySelector('input[name="pay"]:checked');
  return r?r.value:'cod';
}
function renderCoSummary(){
  var t=bagTotals(),fee=deliveryFee(),city=cityInfo(el('coCity').value);
  var pay=PAY_METHODS[selectedPay()],grand=t.total+fee;
  el('coSummary').innerHTML=
    '<div class="row"><span>Items ('+state.bag.length+')</span><b>'+fmt(t.total)+'</b></div>'+
    '<div class="row"><span>You save on sale</span><b style="color:var(--red)">−'+fmt(t.was-t.total)+'</b></div>'+
    '<div class="row"><span>Delivery to '+city[0]+' ('+city[1]+')</span><b>'+(fee===0?'FREE':fmt(fee))+'</b></div>'+
    '<div class="row"><span>Payment method</span><b>'+pay.label+'</b></div>'+
    '<div class="row grand"><span>'+(selectedPay()==='cod'?'Total to pay on delivery':'Total to pay')+
    '</span><span>'+fmt(grand)+'</span></div>';
  el('codAmount').textContent=fmt(grand);
  if(!payProcessing)el('placeBtnText').textContent=pay.verb+' · '+fmt(grand);
}
function showPayPanel(){
  var pay=selectedPay();
  Object.keys(PAY_METHODS).forEach(function(k){
    el('payPanel-'+k).classList.toggle('show',k===pay);
  });
  renderCoSummary();
}
document.querySelectorAll('input[name="pay"]').forEach(function(r){
  r.addEventListener('change',showPayPanel);
});
function setFieldError(id,msg){
  var input=el(id),err=el('err-'+id);
  if(err){err.textContent=msg||'';err.classList.toggle('show',!!msg);}
  if(input)input.setAttribute('aria-invalid',msg?'true':'false');
  return !msg;
}
['coName','coPhone','coAddress','cardNum','cardName','cardExp','cardCvv','epPhone','jcPhone','bankName','bankTitle']
.forEach(function(id){
  var n=el(id);
  if(n){n.addEventListener('input',function(){setFieldError(id,'');});
        n.addEventListener('change',function(){setFieldError(id,'');});}
});
function validPkMobile(v){
  var d=v.replace(/\D/g,'');
  if(d.indexOf('92')===0&&d.length===12)d='0'+d.slice(2);
  return /^03\d{9}$/.test(d);
}
function cardBrand(digits){
  if(/^4/.test(digits))return 'VISA';
  if(/^(5[1-5]|2[2-7])/.test(digits))return 'MASTERCARD';
  if(/^3[47]/.test(digits))return 'AMEX';
  if(/^62/.test(digits))return 'UNIONPAY';
  if(/^6/.test(digits))return 'DISCOVER';
  return 'CARD';
}
function formatCardNumber(digits){
  if(/^3[47]/.test(digits))
    return [digits.slice(0,4),digits.slice(4,10),digits.slice(10,15)].filter(Boolean).join(' ');
  return digits.replace(/(\d{4})(?=\d)/g,'$1 ');
}
function luhnOk(digits){
  var sum=0,alt=false;
  for(var i=digits.length-1;i>=0;i--){
    var d=+digits.charAt(i);
    if(alt){d*=2;if(d>9)d-=9;}
    sum+=d;alt=!alt;
  }
  return digits.length>=13&&sum%10===0;
}
function refreshCardPreview(){
  var digits=el('cardNum').value.replace(/\D/g,'');
  el('cpBrand').textContent=cardBrand(digits);
  el('cpNum').textContent=digits?formatCardNumber(digits):'•••• •••• •••• ••••';
  el('cpName').textContent=(el('cardName').value.trim()||'YOUR NAME').toUpperCase();
  el('cpExp').textContent=el('cardExp').value||'MM/YY';
}
el('cardNum').addEventListener('input',function(){
  var digits=this.value.replace(/\D/g,'').slice(0,19);
  this.value=formatCardNumber(digits);refreshCardPreview();
});
el('cardName').addEventListener('input',refreshCardPreview);
el('cardExp').addEventListener('input',function(){
  var d=this.value.replace(/\D/g,'').slice(0,4);
  this.value=d.length>2?d.slice(0,2)+'/'+d.slice(2):d;
  refreshCardPreview();
});
el('cardCvv').addEventListener('input',function(){
  this.value=this.value.replace(/\D/g,'').slice(0,4);
});
function validatePayment(pay,problems){
  var ok=true;
  function fail(id,msg){setFieldError(id,msg);problems.push(msg);ok=false;}
  if(pay==='card'){
    var digits=el('cardNum').value.replace(/\D/g,'');
    var brand=cardBrand(digits);
    if(!digits)fail('cardNum','Enter the card number.');
    else if(brand==='AMEX'&&digits.length!==15)fail('cardNum','An Amex number has 15 digits — check and try again.');
    else if(digits.length<15||digits.length>19)fail('cardNum','Card number looks too short — check the digits.');
    else if(!luhnOk(digits))fail('cardNum','This card number is not valid — check the digits (demo: 4242 4242 4242 4242).');
    if(el('cardName').value.trim().length<3)fail('cardName','Enter the name printed on the card.');
    var exp=el('cardExp').value.trim(),m=exp.match(/^(\d{2})\/(\d{2})$/);
    if(!m)fail('cardExp','Enter expiry as MM/YY.');
    else{
      var month=+m[1],year=2000+ +m[2],now=new Date();
      if(month<1||month>12)fail('cardExp','Expiry month must be 01–12.');
      else if(year<now.getFullYear()||(year===now.getFullYear()&&month<now.getMonth()+1))
        fail('cardExp','This card has expired — use a future date.');
    }
    var cvv=el('cardCvv').value.trim();
    var cvvWant=brand==='AMEX'?4:3;
    if(!new RegExp('^\\d{'+cvvWant+',4}$').test(cvv))
      fail('cardCvv','Enter the '+cvvWant+'-digit CVV from the back of the card.');
  }else if(pay==='easypaisa'){
    if(!validPkMobile(el('epPhone').value))
      fail('epPhone','Enter a valid EasyPaisa mobile number (03XX-XXXXXXX).');
  }else if(pay==='jazzcash'){
    if(!validPkMobile(el('jcPhone').value))
      fail('jcPhone','Enter a valid JazzCash mobile number (03XX-XXXXXXX).');
  }else if(pay==='bank'){
    if(!el('bankName').value)fail('bankName','Select your bank.');
    if(el('bankTitle').value.trim().length<3)fail('bankTitle','Enter the account title (name on your account).');
  }
  return ok;
}
function clearPaymentFields(){
  ['cardNum','cardName','cardExp','cardCvv','epPhone','jcPhone','bankTitle'].forEach(function(id){
    el(id).value='';setFieldError(id,'');
  });
  el('bankName').value='';setFieldError('bankName','');
  refreshCardPreview();
}
(function(){
  var sel=el('coCity');
  CITIES.forEach(function(c){
    var o=document.createElement('option');o.value=c[0];
    o.textContent=c[0]+' — '+c[1]+', '+fmt(c[2]);
    sel.appendChild(o);
  });
  sel.value='Lahore';
  sel.addEventListener('change',renderCoSummary);
  el('cityTable').innerHTML=CITIES.map(function(c){
    return '<div class="city-row"><b>'+c[0]+'</b><span>'+c[1]+' · '+fmt(c[2])+'</span></div>';
  }).join('');
})();
el('checkoutBtn').addEventListener('click',function(){
  if(!state.bag.length)return;
  el('checkoutNotice').classList.remove('show');
  el('orderDone').classList.remove('show');
  showPayPanel();
  el('checkoutForm').classList.add('show');
  el('checkoutForm').scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest'});
  el('coName').focus({preventScroll:true});
});
el('checkoutForm').addEventListener('submit',function(e){
  e.preventDefault();
  if(payProcessing)return;
  var name=el('coName').value.trim(),phone=el('coPhone').value.trim(),
      addr=el('coAddress').value.trim(),city=el('coCity').value;
  var payKey=selectedPay(),pay=PAY_METHODS[payKey];
  var err=el('coError'),problems=[];
  if(name.length<3){setFieldError('coName','Enter your full name.');problems.push('your full name');}
  if(!validPkMobile(phone)){setFieldError('coPhone','Enter a valid mobile number (03XX-XXXXXXX).');problems.push('a valid phone number');}
  if(addr.length<8){setFieldError('coAddress','Enter your complete address — house, street and area.');problems.push('your complete delivery address');}
  if(!state.bag.length)problems.push('at least one item in the basket');
  validatePayment(payKey,problems);
  if(problems.length){
    err.innerHTML='<b>Please fix the following:</b><br>'+problems.map(function(x){
      return '• '+escapeHTML(x.charAt(0).toUpperCase()+x.slice(1));}).join('<br>');
    err.classList.add('show');
    var firstBad=document.querySelector('#checkoutForm [aria-invalid="true"]');
    if(firstBad)firstBad.focus();
    err.scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest'});
    return;
  }
  err.classList.remove('show');
  var t=bagTotals(),fee=deliveryFee(),grand=t.total+fee;
  var itemCount=state.bag.length,eta=cityInfo(city)[1];
  var btn=el('placeBtn');
  payProcessing=true;
  btn.disabled=true;btn.classList.add('processing');
  el('placeBtnText').textContent=payKey==='cod'?'Placing your order…':
    payKey==='bank'?'Confirming your order…':'Processing payment…';
  setTimeout(function(){
    var num='OF-'+(1000+Math.floor(Math.random()*9000))+'-'+itemCount;
    state.orders[num]={name:name,city:city,pay:pay.label,total:grand,items:itemCount,eta:eta,step:1};
    clearPaymentFields();
    var done=el('orderDone');
    done.innerHTML='<div class="done-check" aria-hidden="true">✓</div>'+
      '<h3>Order <em>confirmed</em></h3>'+
      '<span class="pay-status">'+pay.status+'</span>'+
      '<p>Thank you, <b style="color:#fff">'+escapeHTML(name)+'</b>. This is a frontend demo order — '+
      (payKey==='cod'?'no parcel will ship and nothing is owed.':
        'nothing was charged and no parcel will ship.')+
      ' With a backend connected, this confirmation would be sent by SMS/WhatsApp.</p>'+
      '<p>Your order number</p><div class="ord-num">'+num+'</div>'+
      '<p>'+itemCount+' item(s) · '+fmt(grand)+' · '+pay.label+' · Delivery to '+escapeHTML(city)+' in '+eta+'.</p>'+
      '<div class="done-actions">'+
        '<button type="button" class="btn btn-red" id="doneTrackBtn"><span>Track this order</span></button>'+
        '<a class="btn btn-ghost" href="#shop"><span>Continue shopping</span></a>'+
      '</div>';
    done.classList.add('show');
    el('trackIn').value=num;
    state.bag=[];renderBag();
    el('checkoutForm').classList.remove('show');
    payProcessing=false;btn.disabled=false;btn.classList.remove('processing');
    renderCoSummary();
    el('doneTrackBtn').addEventListener('click',function(){
      doTrack();
      el('trackBox').scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest'});
    });
    done.scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest'});
    toast('<b>Demo order placed</b> — '+num);
  },reduced?250:1500);
});
function trackHTML(num,order){
  var steps=['Order Confirmed','Packed','Shipped','Delivered'];
  var step=order?order.step:2;
  var head=order?
    '<p style="margin:0 0 4px"><b>'+num+'</b> · '+order.items+' item(s) · '+fmt(order.total)+' · '+order.pay+
    '<br>Delivering to '+order.city+' — estimated '+order.eta+'.</p>':
    '<p style="margin:0 0 4px"><b>'+num+'</b> · Demo tracking preview — this number was not placed in this session.</p>';
  return head+'<div class="track-steps">'+steps.map(function(label,i){
    return '<div class="t-step'+(i<=step?' done':'')+'">'+label+'</div>';
  }).join('')+'</div>'+
  '<p style="margin:14px 0 0;color:var(--muted-l);font-weight:600">Current status: <b style="color:var(--ink)">'+
  steps[step]+'</b>. Live courier tracking switches on with a backend.</p>';
}
function doTrack(){
  var num=el('trackIn').value.trim().toUpperCase();
  var box=el('trackResult');
  if(!num){
    box.innerHTML='<p style="margin:0;font-weight:800;color:var(--red)">Enter an order number first — try OF-DEMO-1001.</p>';
    box.classList.add('show');return;
  }
  box.innerHTML=trackHTML(num,state.orders[num]||null);
  box.classList.add('show');
}
el('trackBtn').addEventListener('click',doTrack);
el('trackIn').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();doTrack();}});

/* card buttons (event delegation) */
document.addEventListener('click',function(e){
  var add=e.target.closest('[data-add]');
  if(add){
    var p=byId(add.getAttribute('data-add'));
    addToBag(p);
    toast('<b>'+p.name+'</b> added to your basket');
    return;
  }
  var wish=e.target.closest('[data-wish]');
  if(wish){ toggleWishlist(byId(wish.getAttribute('data-wish'))); return; }
  var cmp=e.target.closest('[data-compare]');
  if(cmp){ toggleCompare(byId(cmp.getAttribute('data-compare'))); return; }
  var view=e.target.closest('[data-view]');
  if(view){ openViewer(byId(view.getAttribute('data-view'))); return; }
  var tryBtn=e.target.closest('[data-try]');
  if(tryBtn){
    var item=byId(tryBtn.getAttribute('data-try'));
    state[item.slot]=item;
    clearPresets(); refreshBuilder();
    el('builder').scrollIntoView({behavior:reduced?'auto':'smooth'});
    toast('<b>'+item.name+'</b> is on the builder board');
  }
});

/* ================= Back to top ================= */
(function(){
  var btn=el('backTop');
  function goTop(){
    window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});
  }
  document.querySelectorAll('[data-back-top]').forEach(function(b){
    b.addEventListener('click',goTop);
  });
  var ticking=false;
  function update(){
    ticking=false;
    var show=window.scrollY>600;
    /* fully hidden (not just transparent) until scrolled, so it is
       never an invisible-but-focusable control on phones */
    if(show&&btn.hidden){
      btn.hidden=false;
      window.requestAnimationFrame(function(){ btn.classList.add('show'); });
    }else if(!show&&!btn.hidden){
      btn.classList.remove('show');
      btn.hidden=true;
    }
  }
  window.addEventListener('scroll',function(){
    if(!ticking){ ticking=true; window.requestAnimationFrame(update); }
  },{passive:true});
  update();
})();

/* ================= Motion: scroll reveal + card entrance + parallax ================= */
/* Extend reveal to section blocks that did not have it, with a small
   stagger between siblings. Sticky columns themselves are left alone
   (transform would fight position:sticky); their inner cards reveal. */
var observeCards=null;
(function(){
  var groups=[
    '.cat-bar,.toolbar,.shop-panels .panel',
    '.builder-head > div,.board,.summary,.slot,.builder-tip',
    '.size-card',
    '.bag-wrap > .kicker,.bag-wrap > h2,.track-box'
  ];
  groups.forEach(function(sel){
    document.querySelectorAll(sel).forEach(function(n,i){
      if(n.classList.contains('reveal'))return;
      n.classList.add('reveal');
      n.style.setProperty('--rd',(Math.min(i,5)*90)+'ms');
    });
  });
  /* Stagger the policy/why cards that already reveal */
  document.querySelectorAll('.policy-grid .reveal,.gaps .reveal,.size-points .size-point')
    .forEach(function(n,i){ n.style.setProperty('--rd',(Math.min(i%4,3)*100)+'ms'); });

  if('IntersectionObserver' in window && !reduced){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
      });
    },{threshold:0.02,rootMargin:'0px 0px 140px 0px'});
    document.querySelectorAll('.reveal').forEach(function(n){ io.observe(n); });
    /* Product cards reveal as they scroll in (and on every filter change) */
    var cardIO=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add('in'); cardIO.unobserve(en.target); }
      });
    },{threshold:0.02,rootMargin:'0px 0px 120px 0px'});
    observeCards=function(){
      document.querySelectorAll('#grid .card:not(.in)').forEach(function(c){ cardIO.observe(c); });
    };
  }else{
    document.querySelectorAll('.reveal').forEach(function(n){ n.classList.add('in'); });
    observeCards=function(){
      document.querySelectorAll('#grid .card').forEach(function(c){ c.classList.add('in'); });
    };
  }

  /* Subtle parallax drift on the giant section words (transform only,
     rAF-throttled, skipped entirely for reduced motion) */
  if(!reduced){
    var words=Array.prototype.slice.call(document.querySelectorAll('.chapter-word'));
    var ticking=false;
    function drift(){
      ticking=false;
      var vh=window.innerHeight;
      words.forEach(function(w){
        var r=w.parentElement.getBoundingClientRect();
        if(r.bottom<0||r.top>vh)return;
        var progress=(r.top+r.height/2-vh/2)/vh;
        w.style.transform='translateX('+(progress*-36).toFixed(1)+'px)';
      });
    }
    window.addEventListener('scroll',function(){
      if(!ticking){ ticking=true; window.requestAnimationFrame(drift); }
    },{passive:true});
    drift();
  }
})();
/* ================= Init ================= */
renderGrid();
refreshBuilder();
renderSize();
renderBag();
renderWishlist();
renderRecent();
renderCompare();
})();
(function(){
  "use strict";
  var stage=document.getElementById('heroStage');
  var flip=document.getElementById('heroFlip');
  var side=document.getElementById('heroSide');
  if(!stage||!flip)return;
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var hero=stage.closest?stage.closest('.hero'):null;
  var pedestal=stage.querySelector('.pedestal');
  var seal=stage.parentElement?stage.parentElement.querySelector('.hero-spec'):null;
  var rot=0, floatY=0, dragging=false, startX=0, startRot=0;
  /* Cursor parallax: target vs eased current values. The picture
     drifts toward the cursor and tilts in 3D; frame/glow/pedestal/
     seal follow at shallower depths. Zeroed while dragging so the
     drag-to-rotate stays clean, and on touch / reduced motion. */
  var tilt={tx:0,ty:0,rx:0,ry:0}, tiltT={tx:0,ty:0,rx:0,ry:0};
  /* Auto-motion state: slow front -> back -> front turn with holds,
     plus a gentle float and sway. Pauses on hover, focus and drag,
     and while the hero is off-screen or the tab is hidden. */
  var auto=!reduced, hovering=false, focused=false, onScreen=true;
  var phase=0, floatPhase=0, offset=0, lastTs=0, resumeAt=performance.now()+1000, pendingSide=null;
  var CYCLE=16;
  function easeInOut(t){ return t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2; }
  function timeline(t){
    /* returns [angle, holdFactor] for cycle time t (seconds) */
    if(t<3)  return [0, Math.min(1,t/0.8)];
    if(t<7)  return [180*easeInOut((t-3)/4), 0];
    if(t<10) return [180, Math.min(1,(t-7)/0.8)];
    if(t<14) return [180+180*easeInOut((t-10)/4), 0];
    return [360, Math.min(1,(t-14)/0.8)];
  }
  function render(animate){
    flip.style.transition=animate&&!reduced?'transform .65s cubic-bezier(.22,.9,.26,1)':'none';
    flip.style.transform='translate3d('+tilt.tx.toFixed(1)+'px,'+(floatY+tilt.ty).toFixed(1)+'px,0)'
      +' rotateX('+tilt.rx.toFixed(2)+'deg) rotateY('+(rot+tilt.ry).toFixed(2)+'deg)';
    stage.style.setProperty('--hero-gx',(tilt.tx*1.5).toFixed(1)+'px');
    stage.style.setProperty('--hero-gy',(tilt.ty*1.5).toFixed(1)+'px');
    stage.style.setProperty('--hero-fx',(tilt.tx*0.38).toFixed(1)+'px');
    stage.style.setProperty('--hero-fy',(tilt.ty*0.38).toFixed(1)+'px');
    if(pedestal)pedestal.style.transform='translateX(calc(-50% + '+(tilt.tx*0.45).toFixed(1)+'px))';
    if(seal)seal.style.transform='translate('+(-tilt.tx*0.35).toFixed(1)+'px,'+(-tilt.ty*0.35).toFixed(1)+'px)';
    var norm=((rot%360)+360)%360;
    if(side)side.textContent=(norm>90&&norm<270)?'Back View':'Front View';
  }
  function scheduleResume(delay,fromInteraction){
    if(reduced)return;
    if(fromInteraction){
      /* Resume the cycle from the side the user left it on. */
      pendingSide=(Math.round(rot/180)%2!==0)?'back':'front';
      resumeAt=performance.now()+delay;
    }else{
      /* Hover/focus pause: continue the same cycle, never jump. */
      resumeAt=Math.max(resumeAt,performance.now()+delay);
    }
  }
  function loop(ts){
    var dt=lastTs?Math.min(50,ts-lastTs):16;
    lastTs=ts;
    var active=auto&&!dragging&&!hovering&&!focused&&onScreen&&!document.hidden&&ts>=resumeAt;
    if(active){
      if(pendingSide!==null){
        phase=pendingSide==='back'?7:0;
        offset=rot-(pendingSide==='back'?180:0);
        pendingSide=null;
      }
      phase+=dt/1000;
      if(phase>=CYCLE){ phase-=CYCLE; offset+=360; }
      floatPhase+=dt/1000;
      var tl=timeline(phase);
      rot=offset+tl[0]+Math.sin(floatPhase*0.7)*5*tl[1];
      floatY=Math.sin(floatPhase*0.9)*7;
      render(false);
    }
    /* Ease the cursor tilt toward its target every frame, even
       while the auto-turn is paused by hover — that is exactly
       when the cursor is moving over the picture. */
    var k=Math.min(1,dt/95), moving=false;
    ['tx','ty','rx','ry'].forEach(function(key){
      var d=tiltT[key]-tilt[key];
      if(Math.abs(d)>0.01){ tilt[key]+=d*k; moving=true; }
      else if(tilt[key]!==tiltT[key]){ tilt[key]=tiltT[key]; moving=true; }
    });
    if(moving&&!active)render(false);
    window.requestAnimationFrame(loop);
  }
  if(auto)window.requestAnimationFrame(loop);
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(en){ onScreen=en[0].isIntersecting; },{threshold:0.05}).observe(stage);
  }
  stage.addEventListener('pointerenter',function(){ hovering=true; });
  stage.addEventListener('pointerleave',function(){ hovering=false; scheduleResume(700); });
  /* Cursor move over the hero: picture drifts + tilts toward it.
     Measured against the picture stage and clamped, so moving
     anywhere across the hero leans the picture that way. */
  function resetTilt(){ tiltT.tx=0; tiltT.ty=0; tiltT.rx=0; tiltT.ry=0; }
  if(finePointer&&!reduced&&hero){
    hero.addEventListener('pointermove',function(e){
      if(e.pointerType==='touch')return;
      if(dragging){ resetTilt(); return; }
      var r=stage.getBoundingClientRect();
      if(!r.width||!r.height)return;
      var nx=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-0.5)*2));
      var ny=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-0.5)*2));
      tiltT.tx=nx*16;
      tiltT.ty=ny*11;
      tiltT.ry=nx*10;
      tiltT.rx=-ny*7;
    },{passive:true});
    hero.addEventListener('pointerleave',resetTilt);
  }
  stage.addEventListener('focusin',function(){ focused=true; });
  stage.addEventListener('focusout',function(){ focused=false; scheduleResume(900); });
  stage.addEventListener('pointerdown',function(e){
    dragging=true; startX=e.clientX; startRot=rot; resetTilt();
    try{stage.setPointerCapture(e.pointerId);}catch(err){}
  });
  stage.addEventListener('pointermove',function(e){
    if(!dragging)return;
    rot=startRot+(e.clientX-startX)*0.55;
    render(false);
  });
  function end(){
    if(!dragging)return;
    dragging=false;
    rot=Math.round(rot/180)*180;
    render(true);
    scheduleResume(2800,true);
  }
  stage.addEventListener('pointerup',end);
  stage.addEventListener('pointercancel',end);
  stage.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){rot=Math.round(rot/180)*180+180; render(true); scheduleResume(2800,true); e.preventDefault();}
    else if(e.key==='ArrowLeft'){rot=Math.round(rot/180)*180-180; render(true); scheduleResume(2800,true); e.preventDefault();}
  });
  render(false);
})();
