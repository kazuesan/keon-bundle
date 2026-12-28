(function(){
'use strict';
var $=function(id){return document.getElementById(id);}, products=window.KEON_PRODUCTS||[], memory={};
var prefix='keon-v35-';
function read(k,f){try{var v=localStorage.getItem(prefix+k);return v===null?f:JSON.parse(v);}catch(e){return Object.prototype.hasOwnProperty.call(memory,k)?memory[k]:f;}}
function write(k,v){memory[k]=v;try{localStorage.setItem(prefix+k,JSON.stringify(v));return true;}catch(e){return false;}}
var saved=read('saved',[]),bag=read('bag',[]),previousFocus=null,timer;
var checkoutStep='bag', reviewed=null;
var fpxBanks=["Maybank", "CIMB Bank", "Bank Islam", "Bank Simpanan Nasional (BSN)", "RHB Bank", "Public Bank", "Hong Leong Bank", "AmBank", "Affin Bank", "Bank Rakyat", "Bank Muamalat", "UOB Malaysia"];
function item(id){return products.find(function(p){return p.id===id;});}
function money(n){return 'RM'+n.toFixed(2);}
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(timer);timer=setTimeout(function(){$('toast').classList.remove('show');},2400);}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function button(action,id,text,cls,disabled){return '<button type="button" class="'+cls+'" data-action="'+action+'" data-id="'+id+'"'+(disabled?' disabled="disabled"':'')+'>'+text+'</button>';}
function card(p){return '<div class="product"><img loading="lazy" decoding="async" src="'+p.image+'" alt="'+esc(p.name)+' reference photograph; not confirmed KEON stock" /><div class="details"><span class="stock '+(p.stock?'in':'out')+'">'+(p.stock?'Sample available':'Sample sold out')+'</span><h3>'+esc(p.name)+'</h3><p>'+p.categoryName+' · '+p.size+' · Demo</p><p class="price">'+money(p.price)+'</p><div class="product-actions">'+button('quick',p.id,'Details','secondary')+button('save',p.id,saved.includes(p.id)?'Saved ✓':'Save','secondary')+button('add',p.id,bag.includes(p.id)?'In bag':p.stock?'Add to bag':'Sold out','button',!p.stock||bag.includes(p.id))+'</div></div></div>';}
function cards(el,arr){if(!el)return;el.innerHTML=arr.length?arr.map(card).join(''):'<div class="empty">No matching sample products. Try changing your filters.</div>';}
function matchesCat(p,cat){return cat==='all'||cat===p.category||(cat==='clothing'&&p.kind==='tee')||(cat==='accessories'&&p.kind==='accessory');}
function updateSizes(){
 var el=$('catalog'),cat=$('category').value,select=$('size'),label=$('size-label'),help=$('size-help'),old=select.value;
 var set=products.filter(function(p){return (!el.classList.contains('new-only')||p.new)&&matchesCat(p,cat);});
 var sizes=Array.from(new Set(set.map(function(p){return p.size;})));
 var clothing=cat==='clothing'||cat==='graphic-tees'||cat==='band-tees'||cat==='branded-clothing';
 var accessories=cat==='accessories'||cat==='caps'||cat==='sunglasses';
 var sizeTitle=clothing?'Clothing size':cat==='footwear'?'Shoe size (UK)':accessories?'Accessory fit':'Size';
 label.textContent=sizeTitle;
 if(cat==='all'){select.innerHTML='<option value="all">Choose category first</option>';select.disabled=true;select.value='all';help.textContent='Choose clothing, footwear or accessories first.';return;}
 if(!sizes.length){select.innerHTML='<option value="all">No sample sizes</option>';select.disabled=true;select.value='all';help.textContent='No sample items in this category.';return;}
 select.disabled=false;
 select.innerHTML='<option value="all">All '+(clothing?'clothing sizes':cat==='footwear'?'shoe sizes':'fits')+'</option>'+sizes.map(function(size){return '<option value="'+esc(size)+'">'+esc(size)+'</option>';}).join('');
 select.value=sizes.includes(old)?old:'all';
 help.textContent=clothing?'Sample clothing sizes only.':cat==='footwear'?'UK footwear sizes only.':'Accessory sizing only.';
}
function filter(){var el=$('catalog');if(!el)return;var q=$('search').value.toLowerCase().trim(),cat=$('category').value,size=$('size').value,stock=$('stock').value,sort=$('price').value;var a=products.filter(function(p){return (!el.classList.contains('new-only')||p.new)&& matchesCat(p,cat)&&(size==='all'||size===p.size)&&(stock==='all'||(stock==='in')===p.stock)&&(!q||(p.name+' '+p.categoryName+' '+p.condition).toLowerCase().includes(q));});if(sort!=='default')a.sort(function(x,y){return sort==='low'?x.price-y.price:y.price-x.price;});$('results').textContent=a.length+' sample product'+(a.length===1?'':'s');cards(el,a);}
function bagRender(){if(!$('cart-list'))return;var arr=bag.map(item).filter(Boolean);$('cart-list').innerHTML=arr.length?arr.map(function(p){return '<div class="cart-row"><img loading="lazy" decoding="async" src="'+p.image+'" alt="real reference photograph" /><div class="grow"><strong>'+p.name+'</strong><p>'+p.size+' · '+money(p.price)+'</p>'+button('remove',p.id,'Remove','secondary')+'</div></div>';}).join(''):'<p class="empty">Your demo bag is empty.</p>';$('subtotal').textContent=money(arr.reduce(function(n,p){return n+p.price;},0));cards($('wishlist'),saved.map(item).filter(Boolean));if($('checkout')){$('checkout').disabled=!arr.length||arr.some(function(p){return !p.stock;});$('checkout-status').textContent=!arr.length?'Add a sample item to continue.':arr.some(function(p){return !p.stock;})?'Remove unavailable items before checkout.':'Sample items ready for demo checkout.';}if(checkoutStep!=='bag')renderCheckoutSummary();}
function refresh(){document.querySelectorAll('[id=bag-count]').forEach(function(el){el.textContent=bag.length;});filter();cards($('featured'),products.filter(function(p){return p.new;}).slice(0,6));bagRender();if($('outfit')&&look.length)renderLook();}
function add(id){var p=item(id);if(!p||!p.stock){toast('This sample is sold out.');return;}if(bag.includes(id)){toast('This one-of-one sample is already in your bag.');return;}bag.push(id);write('bag',bag);refresh();toast('Added to demo bag.');}
function quick(id){var p=item(id);if(!p)return;previousFocus=document.activeElement;$('quick-body').innerHTML='<div class="quick-detail"><img loading="lazy" decoding="async" src="'+p.image+'" alt="real reference photograph" /><div><p class="kicker">Sample detail</p><h2>'+p.name+'</h2><p class="price">'+money(p.price)+'</p><p><strong>Size:</strong> '+p.size+'</p><p><strong>Measurements:</strong> '+p.measure+'</p><p><strong>Condition:</strong> '+p.condition+'</p><p><strong>Stock:</strong> '+(p.stock?'Sample available':'Sample sold out')+'</p><p>Demonstration only. Photograph supplied by the project group or sourced from Pexels. The item, size, price, condition and stock status are not confirmed KEON inventory.</p><div class="product-actions">'+button('save',id,saved.includes(id)?'Saved ✓':'Save','secondary')+button('add',id,bag.includes(id)?'In bag':'Add to bag','button',!p.stock||bag.includes(id))+'</div></div></div>';$('quick').classList.remove('hidden');$('close-quick').focus();}
function close(){ $('quick').classList.add('hidden'); if(previousFocus&&document.contains(previousFocus))previousFocus.focus();}
document.body.classList.add('js');if(read('dark',false))document.body.classList.add('dark');
$('theme').onclick=function(){document.body.classList.toggle('dark');write('dark',document.body.classList.contains('dark'));};
$('menu').onclick=function(){$('all-pages').classList.toggle('open');};
$('close-quick').onclick=close;$('quick').onclick=function(e){if(e.target===$('quick'))close();};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();$('all-pages').classList.remove('open');}if(e.key==='Tab'&&!$('quick').classList.contains('hidden')){var f=Array.from($('quick').querySelectorAll('button:not([disabled])'));if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus();}}});
document.addEventListener('click',function(e){var b=e.target.closest('button[data-action]');if(!b)return;var id=b.getAttribute('data-id'),action=b.getAttribute('data-action');if(action==='quick')quick(id);if(action==='add'){add(id);if(!$('quick').classList.contains('hidden')){b.disabled=true;b.textContent='In bag';}}if(action==='remove'){bag=bag.filter(function(x){return x!==id;});write('bag',bag);refresh();toast('Removed from demo bag.');}if(action==='save'){var on=saved.includes(id);saved=on?saved.filter(function(x){return x!==id;}):saved.concat(id);write('saved',saved);refresh();b.textContent=on?'Save':'Saved ✓';toast(on?'Removed from saved finds.':'Saved for later.');}});
if($('catalog')){var pageCat=products.find(function(p){return $('catalog').classList.contains(p.category);});if(pageCat){$('category').value=pageCat.category; $('category').disabled=true;}updateSizes();['search','category','size','stock','price'].forEach(function(id){$(id).addEventListener(id==='search'?'input':'change',function(){if(id==='category'){ $('size').value='all';updateSizes(); }filter();});});$('reset').onclick=function(){$('search').value='';$('category').value=pageCat?pageCat.category:'all';$('size').value='all';$('stock').value='all';$('price').value='default';updateSizes();filter();};}
function checkoutOrder(){
 var arr=bag.map(item).filter(Boolean);
 return {items:arr,amount:arr.reduce(function(n,p){return n+p.price;},0),valid:arr.length>0&&arr.length===bag.length&&arr.every(function(p){return p.stock; }),signature:bag.join('|')};
}
function renderCheckoutSummary(){
 if(!$('checkout-items'))return;
 var o=checkoutOrder();
 $('checkout-items').innerHTML=o.items.map(function(p){return '<div class="checkout-item"><div><strong>'+esc(p.name)+'</strong><p>'+esc(p.size)+' · sample</p></div><span>'+money(p.price)+'</span></div>';}).join('');
 $('checkout-total').textContent=money(o.amount);
}
function checkoutView(step){
 checkoutStep=step;
 var opened=step!=='bag';
 $('bag-view').classList[opened?'add':'remove']('hidden');
 $('checkout-panel').classList[opened?'remove':'add']('hidden');
 if($('checkout').setAttribute)$('checkout').setAttribute('aria-expanded',opened?'true':'false');
 if(opened){
  ['select','review','done'].forEach(function(s){$('fpx-'+s+'-stage').classList[s===step?'remove':'add']('hidden');});
  $('checkout-heading').textContent=step==='select'?'Choose payment method':step==='review'?'Review checkout':'Demo confirmation';
  renderCheckoutSummary();
  if($('checkout-heading').focus)$('checkout-heading').focus();
  if($('checkout-panel').scrollIntoView)$('checkout-panel').scrollIntoView({block:'start'});
 }else{
  reviewed=null;
  $('fpx-bank').value='';
  $('checkout-error').textContent='';
  if($('checkout').focus)$('checkout').focus();
 }
}
if($('checkout')){
 $('checkout').onclick=function(){
  if(!checkoutOrder().valid){$('checkout-status').textContent='Add available sample items to your bag first.';return;}
  reviewed=null;$('fpx-bank').value='';$('checkout-error').textContent='';checkoutView('select');
 };
 $('checkout-back').onclick=function(){checkoutView('bag');};
 $('fpx-bank').onchange=function(){$('checkout-error').textContent='';};
 $('fpx-review-button').onclick=function(){
  var bank=$('fpx-bank').value,o=checkoutOrder();
  if(!o.valid){checkoutView('bag');$('checkout-status').textContent='Your sample bag is unavailable. Please check your items.';return;}
  if(fpxBanks.indexOf(bank)===-1){$('checkout-error').textContent='Please choose a bank to continue.';$('fpx-bank').focus();return;}
  reviewed={bank:bank,amount:o.amount,signature:o.signature};
  $('review-bank').textContent=bank;$('review-amount').textContent=money(o.amount);
  $('checkout-error').textContent='';checkoutView('review');
 };
 $('fpx-edit-bank').onclick=function(){reviewed=null;checkoutView('select');};
 $('fpx-simulate').onclick=function(){
  var o=checkoutOrder();
  if(!reviewed||!o.valid||o.signature!==reviewed.signature||o.amount!==reviewed.amount||fpxBanks.indexOf(reviewed.bank)===-1){
   reviewed=null;checkoutView('select');$('checkout-error').textContent='The sample bag changed. Review the updated order again.';return;
  }
  $('receipt-bank').textContent=reviewed.bank;$('receipt-amount').textContent=money(reviewed.amount);
  checkoutView('done');
 };
 $('fpx-done').onclick=function(){checkoutView('bag');};
}

var look=[];
function renderLook(){cards($('outfit'),look);$('outfit-total').textContent='Example outfit subtotal: '+money(look.reduce(function(n,p){return n+p.price;},0))+' (sample only)';}
if($('mix')){['top','shoe','accessory'].forEach(function(id){var kind=id==='top'?'tee':id;$ (id).innerHTML=products.filter(function(p){return p.kind===kind;}).map(function(p){return '<option value="'+p.id+'">'+p.name+' ('+money(p.price)+')'+(p.stock?'':' – sample sold out')+'</option>';}).join('');});$('mix').onclick=function(){look=['top','shoe','accessory'].map(function(id){return item($(id).value);});renderLook();};$('add-look').onclick=function(){if(!look.length){toast('Build a look first.');return;}look.forEach(function(p){if(p.stock&&!bag.includes(p.id))bag.push(p.id);});write('bag',bag);refresh();toast('Available sample items added.');};$('mix').click();}
if($('feedback')){var prior=read('feedback',null);if(prior){$('rating').value=prior.rating;$('message').value=prior.message;}$('feedback').onsubmit=function(e){e.preventDefault();var rating=$('rating').value,message=$('message').value.trim();if(!rating||!message){$('feedback-status').textContent='Choose a rating and enter a comment.';return;}$('feedback-status').textContent=write('feedback',{rating:rating,message:message})?'Feedback saved in this browser only; not sent.':'Feedback stored for this page only; browser storage unavailable.';};$('clear-feedback').onclick=function(){write('feedback',null);$('rating').value='';$('message').value='';$('feedback-status').textContent='Saved feedback cleared.';};}
refresh();
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){var observer=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target);}});},{threshold:.1});document.querySelectorAll('.cat-card,.split').forEach(function(e){observer.observe(e);});}
})();

// KEON BUNDLE V3.6 — original background music, opt-in per browsing session.
(function () {
  'use strict';
  if (document.getElementById('keon-music-player')) return;
  var stateKey = 'keon-music-session-v1';
  var volumeKey = 'keon-music-volume-v1';
  var previous = {};
  var preferredVolume = 0.18;
  try {
    previous = JSON.parse(sessionStorage.getItem(stateKey) || '{}') || {};
    var storedVolume = localStorage.getItem(volumeKey);
    if (storedVolume !== null && Number.isFinite(Number(storedVolume))) {
      preferredVolume = Math.max(0, Math.min(1, Number(storedVolume)));
    }
  } catch (e) { /* Playback still works if storage is unavailable. */ }

  var player = document.createElement('div');
  player.id = 'keon-music-player';
  player.className = 'keon-music-player';
  player.setAttribute('role', 'group');
  player.setAttribute('aria-label', 'Background music controls');
  player.innerHTML =
    '<button type="button" class="keon-music-toggle" aria-label="Play background music" aria-pressed="false" title="Play background music">' +
      '<span class="keon-music-icon" aria-hidden="true"></span>' +
    '</button>' +
    '<div class="keon-music-info">' +
      '<span class="keon-music-title">KEON RADIO</span>' +
      '<span class="keon-music-status" aria-live="polite">Vintage hip-hop · Off</span>' +
    '</div>' +
    '<label class="keon-volume-label" title="Music volume">' +
      '<span class="keon-volume-icon" aria-hidden="true"></span>' +
      '<input type="range" class="keon-volume" aria-label="Background music volume" min="0" max="100" step="1" value="18" />' +
    '</label>';
  var audio = document.createElement('audio');
  audio.id = 'keon-background-audio';
  audio.src = 'assets/keon-beat.mp3';
  audio.loop = true;
  audio.preload = 'none';
  audio.volume = preferredVolume;
  audio.setAttribute('aria-hidden', 'true');
  player.appendChild(audio);
  document.body.appendChild(player);

  var toggle = player.querySelector('.keon-music-toggle');
  var status = player.querySelector('.keon-music-status');
  var volume = player.querySelector('.keon-volume');
  volume.value = Math.round(preferredVolume * 100);
  var wantsPlayback = previous.playing === true;
  var resumeAt = Number(previous.position);
  var pending = false;
  var leaving = false;

  function storeState() {
    try {
      sessionStorage.setItem(stateKey, JSON.stringify({
        playing: wantsPlayback,
        position: Number.isFinite(audio.currentTime) ? audio.currentTime : 0
      }));
    } catch (e) { /* Optional persistence. */ }
  }
  function update(message) {
    var playing = !audio.paused && !audio.ended;
    player.classList.toggle('is-playing', playing);
    toggle.setAttribute('aria-pressed', playing ? 'true' : 'false');
    toggle.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
    toggle.title = playing ? 'Pause background music' : 'Play background music';
    status.textContent = message || (playing ? 'Vintage hip-hop · Playing' : 'Vintage hip-hop · Off');
  }
  function tryPlay() {
    if (pending) return;
    wantsPlayback = true;
    pending = true;
    update('Loading beat…');
    var promise;
    try { promise = audio.play(); } catch (e) { promise = Promise.reject(e); }
    Promise.resolve(promise).then(function () {
      pending = false;
      update();
      storeState();
    }).catch(function () {
      pending = false;
      wantsPlayback = false;
      update(audio.error ? 'Audio unavailable · Try again' : 'Tap play to listen');
      storeState();
    });
  }
  toggle.addEventListener('click', function () {
    if (!audio.paused || pending) {
      wantsPlayback = false;
      audio.pause();
      update();
      storeState();
    } else {
      tryPlay();
    }
  });
  volume.addEventListener('input', function () {
    audio.volume = Number(volume.value) / 100;
    try { localStorage.setItem(volumeKey, String(audio.volume)); } catch (e) {}
  });
  audio.addEventListener('loadedmetadata', function () {
    if (Number.isFinite(resumeAt) && resumeAt > 0 && Number.isFinite(audio.duration) && audio.duration > 0) {
      try { audio.currentTime = resumeAt % audio.duration; } catch (e) {}
    }
    resumeAt = 0;
  });
  audio.addEventListener('playing', function () { update(); storeState(); });
  audio.addEventListener('pause', function () {
    update();
    if (!leaving) storeState();
  });
  audio.addEventListener('error', function () { wantsPlayback = false; update('Audio unavailable'); storeState(); });
  window.addEventListener('pagehide', function () { leaving = true; storeState(); });
  window.addEventListener('pageshow', function (event) {
    leaving = false;
    if (event.persisted && wantsPlayback && audio.paused) tryPlay();
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') storeState();
  });
  // Fresh visits are silent. Resume only if a visitor previously pressed play.
  // Browser autoplay rules can block an automatic resume; the button stays usable.
  if (wantsPlayback) tryPlay();
  else update();
})();
