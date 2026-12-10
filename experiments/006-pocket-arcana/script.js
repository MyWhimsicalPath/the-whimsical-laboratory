// Pocket Arcana — Experiment 006. The content is folkloric and for creative reflection.
const ingredients = [
  {id:'lavender',name:'Lavender',icon:'🪻',category:'flowers',color:'#9b83b9'},
  {id:'rose',name:'Rose petals',icon:'🌹',category:'flowers',color:'#b9546b'},
  {id:'chamomile',name:'Chamomile',icon:'🌼',category:'flowers',color:'#d9b85b'},
  {id:'jasmine',name:'Jasmine',icon:'🌸',category:'flowers',color:'#e4d6ad'},
  {id:'rosemary',name:'Rosemary',icon:'🌿',category:'herbs',color:'#687d5c'},
  {id:'basil',name:'Basil',icon:'🍃',category:'herbs',color:'#6c935b'},
  {id:'bay',name:'Bay leaf',icon:'🌱',category:'herbs',color:'#97a56a'},
  {id:'cinnamon',name:'Cinnamon',icon:'🪵',category:'extras',color:'#af794b'},
  {id:'salt',name:'Sea salt',icon:'🧂',category:'extras',color:'#f4ede0'},
  {id:'rice',name:'Rice',icon:'🌾',category:'extras',color:'#d7c18e'},
  {id:'cloves',name:'Cloves',icon:'✦',category:'extras',color:'#654832'},
  {id:'rosequartz',name:'Rose quartz',icon:'💗',category:'crystals',color:'#e5a5b0'},
  {id:'amethyst',name:'Amethyst',icon:'💜',category:'crystals',color:'#9274bb'},
  {id:'clearquartz',name:'Clear quartz',icon:'💎',category:'crystals',color:'#c6d9df'},
  {id:'tourmaline',name:'Black tourmaline',icon:'🖤',category:'crystals',color:'#37343b'},
];
const recipes = {
  free:{note:'Choose whatever you like. Every jar starts as an empty possibility.',items:[],wax:'#812f45',name:''},
  love:{note:'Rose petals for affection, lavender for gentleness, rose quartz for self-love.',items:['rose','lavender','rosequartz'],wax:'#ba7189',name:'A Tender Heart'},
  protection:{note:'Rosemary for protection, sea salt for purification, dark tourmaline for symbolic boundaries.',items:['rosemary','salt','tourmaline'],wax:'#252735',name:'The Guardian'},
  prosperity:{note:'Basil for prosperity, cinnamon for abundance and rice for plenty.',items:['basil','cinnamon','rice'],wax:'#aa8250',name:'The Golden Door'},
  calm:{note:'Lavender and chamomile for calm, amethyst for contemplation.',items:['lavender','chamomile','amethyst'],wax:'#70608e',name:'A Quiet Mind'}
};
let contents=[],isCorked=false,isSealed=false,category='all';
const $=id=>document.getElementById(id);
function render(){
  const grid=$('ingredient-grid'); grid.innerHTML='';
  ingredients.filter(x=>category==='all'||x.category===category).forEach(item=>{
    const b=document.createElement('button');b.className='ingredient';b.type='button';
    const e=document.createElement('span');e.className='illustration';e.innerHTML=ingredientDrawing(item.id);
    const n=document.createElement('span');n.textContent=item.name;b.append(e,n);
    b.title=`Add ${item.name}`;b.addEventListener('click',()=>add(item.id));grid.append(b);
  });
  const chips=$('selected-items');chips.innerHTML='';
  if(!contents.length){const i=document.createElement('i');i.textContent='An empty jar. An alarming amount of potential.';chips.append(i)}
  contents.forEach((id,index)=>{const item=ingredients.find(x=>x.id===id);if(!item)return;const b=document.createElement('button');b.className='chip';b.innerHTML=ingredientDrawing(item.id)+'<span></span>';b.querySelector('span').textContent=item.name+' ×';b.title='Remove this ingredient';b.addEventListener('click',()=>{contents.splice(index,1);render()});chips.append(b)});
  $('jar-count').textContent=contents.length?`${contents.length} little ${contents.length===1?'wonder':'wonders'} inside`:'The jar is waiting.';
  $('jar-label').textContent=$('jar-name').value.trim()||'An Untitled Intention';
  $('cork').classList.toggle('hidden',!isCorked);
  $('wax').classList.toggle('hidden',!isSealed);
  $('wax-shape').setAttribute('fill',$('wax-color').value);
  $('wax-stamp').setAttribute('fill',$('wax-color').value);
  const hasWish=Boolean($('jar-wish').value.trim());
  $('paper-scroll').classList.toggle('hidden',!hasWish);
  $('read-wish-btn').disabled=!hasWish;
  const svg=$('ingredients-inside');svg.replaceChildren();
  contents.slice(-12).forEach((id,i)=>{
    const item=ingredients.find(x=>x.id===id);if(!item)return;
    // Larger independent illustrated specimens, gently layered at the bottom of the bottle.
    const x=89+((i*57)%129), y=348-Math.floor(i/4)*34-(i%3)*3;
    const ns='http://www.w3.org/2000/svg';
    const g=document.createElementNS(ns,'g');
    g.setAttribute('transform',`translate(${x} ${y}) rotate(${(i*41)%55-25}) scale(${i%3===0?0.86:0.78})`);
    // Parse the identical SVG illustration used on the shelf; no external image dependencies.
    const doc=new DOMParser().parseFromString(ingredientDrawing(item.id),'image/svg+xml');
    const art=doc.documentElement;
    art.setAttribute('x','-31');art.setAttribute('y','-55');art.setAttribute('width','64');art.setAttribute('height','64');
    g.append(document.importNode(art,true));svg.append(g);
  });
}
function add(id){if(contents.length>=12){notify('No more room. This bottle has reached its emotional capacity.');return}contents.push(id);render()}
function notify(msg){$('feedback').textContent=msg}
function setRecipe(key){const r=recipes[key];contents=[...r.items];$('jar-wish').value='';isCorked=false;isSealed=false;$('jar-name').value=r.name;$('wax-color').value=r.wax;$('recipe-note').textContent=r.note;document.querySelectorAll('.recipe').forEach(b=>b.classList.toggle('active',b.dataset.recipe===key));notify('');render()}
function readSaved(){try{return JSON.parse(localStorage.getItem('pocket-arcana-jars')||'[]')}catch{return []}}
function showSaved(){const shelf=$('saved-jars');shelf.replaceChildren();const all=readSaved();if(!all.length){const p=document.createElement('p');p.className='hint';p.textContent='No jars filed yet. The Coven keeps unusually tidy records.';shelf.append(p);return}all.forEach((jar,i)=>{
  const card=document.createElement('div');card.className='saved-card';const symbol=document.createElement('div');symbol.textContent='✧ ⚗ ✧';const h=document.createElement('h3');h.textContent=jar.name||'Untitled jar';const p=document.createElement('p');p.textContent=`${new Date(jar.date).toLocaleDateString()} · ${jar.items.length} ingredients`;
  const open=document.createElement('button');open.textContent='Open';open.onclick=()=>{contents=[...jar.items];isCorked=jar.corked;isSealed=jar.sealed;$('jar-name').value=jar.name;$('jar-wish').value=jar.wish;$('wax-color').value=jar.wax;render();notify(jar.wish?'Your paper slip is back inside. Choose “Read the paper slip” to open it.':'The archive has surrendered its evidence.');window.scrollTo({top:0,behavior:'smooth'})};
  const del=document.createElement('button');del.textContent='Delete';del.onclick=()=>{if(!confirm('Remove this jar from your shelf?'))return;const next=readSaved();next.splice(i,1);localStorage.setItem('pocket-arcana-jars',JSON.stringify(next));showSaved()};card.append(symbol,h,p,open,del);shelf.append(card);
})}
document.querySelectorAll('.recipe').forEach(b=>b.addEventListener('click',()=>setRecipe(b.dataset.recipe)));
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button[data-category]');if(!b)return;category=b.dataset.category;document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('active',x===b));render()});
$('jar-name').addEventListener('input',render);$('jar-wish').addEventListener('input',render);$('wax-color').addEventListener('change',render);
$('empty-btn').onclick=()=>{contents=[];isCorked=false;isSealed=false;render();notify('A fresh start. The evidence has been cleared.')};
$('cork-btn').onclick=()=>{isCorked=!isCorked;if(!isCorked)isSealed=false;render();notify(isCorked?'Corked the matter. The Coven may now speculate. ✧':'Uncorked. The plot thickens.')};
$('seal-btn').onclick=()=>{if(!contents.length){notify('An empty jar sealed with confidence is still an empty jar.');return}isCorked=true;isSealed=true;render();notify('The affair is sealed. Please admire the unnecessarily dramatic wax. ✧')};
$('save-btn').onclick=()=>{if(!contents.length){notify('One ingredient, please. We have standards, however flexible.');return}const jar={name:$('jar-name').value.trim(),wish:$('jar-wish').value.trim(),items:[...contents],corked:isCorked,sealed:isSealed,wax:$('wax-color').value,date:new Date().toISOString()};try{const all=readSaved();all.unshift(jar);localStorage.setItem('pocket-arcana-jars',JSON.stringify(all));showSaved();notify('Filed away like a respectable little secret. ✦')}catch{notify('Browser storage is unavailable. Try opening the project in a browser with local storage enabled.')}};
$('read-wish-btn').onclick=()=>{const wish=$('jar-wish').value.trim();if(!wish)return;$('wish-display').textContent=wish;$('wish-dialog').showModal()};
$('download-btn').onclick=downloadKeepsake;

// Portable PNG export. SVG artwork is embedded, so no remote images or account are required.
function drawWrapped(ctx,text,x,y,maxWidth,lineHeight,maxLines){
  const words=text.split(/\s+/).filter(Boolean);let line='',lines=0;
  for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y);y+=lineHeight;lines++;line=word;if(lines>=maxLines)break}else line=test}
  if(line&&lines<maxLines)ctx.fillText(line,x,y);
}
function moon(ctx,x,y,r){ctx.save();ctx.strokeStyle='#9e8254';ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(x,y,r,Math.PI*.4,Math.PI*1.6);ctx.stroke();ctx.restore()}
function flourish(ctx,x,y,flip=1){ctx.save();ctx.translate(x,y);ctx.scale(flip,1);ctx.strokeStyle='#a18b71';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(10,-70,64,-100,72,-178);ctx.stroke();for(let i=0;i<5;i++){ctx.save();ctx.translate(14+i*11,-24-i*27);ctx.rotate(i%2?-1:1);ctx.fillStyle=i%2?'#7b8164':'#9aa183';ctx.beginPath();ctx.ellipse(0,-11,7,17,0,0,Math.PI*2);ctx.fill();ctx.restore()}ctx.restore()}
async function snapshotJar(){
  const originalSvg=document.querySelector('svg.jar');const copy=originalSvg.cloneNode(true);
  copy.setAttribute('xmlns','http://www.w3.org/2000/svg');copy.setAttribute('width','620');copy.setAttribute('height','840');
  copy.querySelectorAll('.hidden').forEach(el=>el.setAttribute('display','none'));
  // Export glass is translucent, not a solid white 'milk bottle'.
  const bottle=copy.querySelector('path[fill="url(#glass)"]');
  // A subtle tint on parchment; both available exports are keepsake cards.
  if(bottle) bottle.setAttribute('fill','rgba(190,178,160,0.07)');
  // Inline all visibility so export does not depend on external styles.
  const markup=new XMLSerializer().serializeToString(copy);
  const url=URL.createObjectURL(new Blob([markup],{type:'image/svg+xml;charset=utf-8'}));
  try {const img=new Image();await new Promise((ok,fail)=>{img.onload=ok;img.onerror=fail;img.src=url});return img}
  finally{setTimeout(()=>URL.revokeObjectURL(url),5000)}
}
async function downloadKeepsake(){
 const button=$('download-btn');button.disabled=true;const original=button.textContent;button.textContent='Making a little magic…';
 try{
  const kind=$('export-style').value;
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas unavailable');
  const jarImg=await snapshotJar();
    canvas.width=1080;canvas.height=1450;
    const bg=ctx.createLinearGradient(0,0,1080,1450);bg.addColorStop(0,'#faf0dd');bg.addColorStop(1,'#e5d1b3');ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1450);
    ctx.strokeStyle='#92785c';ctx.lineWidth=2;ctx.strokeRect(38,38,1004,1374);ctx.lineWidth=.8;ctx.strokeRect(54,54,972,1342);
    // Hand-drawn occult corners and antique botanical engraving.
    ctx.fillStyle='#75364b';for(const [x,y] of [[85,85],[995,85],[85,1365],[995,1365]]){ctx.beginPath();ctx.moveTo(x,y-8);ctx.lineTo(x+7,y);ctx.lineTo(x,y+8);ctx.lineTo(x-7,y);ctx.closePath();ctx.fill()}
    flourish(ctx,115,1170);flourish(ctx,965,1170,-1);
    ctx.fillStyle='#78364b';ctx.textAlign='center';ctx.font='20px Georgia, serif';ctx.fillText('✧  A LITTLE MAGIC, BOTTLED BY HAND  ✧',540,130);
    const exportTitle=$('jar-name').value.trim()||'An Untitled Intention';
    ctx.fillStyle='#332923';ctx.font=`italic ${exportTitle.length>24?43:exportTitle.length>16?52:62}px Georgia, serif`;
    drawWrapped(ctx,exportTitle,540,200,830,55,2);
    // Leave room between two-line titles and the top of the wax seal.
    ctx.drawImage(jarImg,230,314,620,780);
    ctx.fillStyle='#755f50';ctx.font='24px Georgia, serif';ctx.fillText(`${contents.length} ingredients  ·  ${isSealed?'Wax sealed':isCorked?'Corked':'Open jar'}`,540,1115);
    if(kind==='revealed'&&$('jar-wish').value.trim()){
      ctx.save();ctx.fillStyle='#f8edd4';ctx.strokeStyle='#bb9b70';ctx.lineWidth=1.5;ctx.fillRect(220,1150,640,154);ctx.strokeRect(220,1150,640,154);
      ctx.fillStyle='#78364b';ctx.font='italic 24px Georgia, serif';drawWrapped(ctx,'“'+$('jar-wish').value.trim()+'”',540,1200,570,32,3);ctx.restore();
    }else{
      ctx.fillStyle='#8c765f';ctx.font='italic 23px Georgia, serif';ctx.fillText('Some wishes are best kept close.',540,1209);
    }
    ctx.fillStyle='#785c4d';ctx.font='15px Georgia, serif';ctx.fillText('MADE IN THE POCKET ARCANA',540,1355);
  const filename=($('jar-name').value.trim()||'pocket-arcana').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'-'+kind+'.png';
  await PocketExport.present(canvas,filename);
  notify('Your '+(kind==='revealed'?'open letter':'private keepsake')+' is ready. ✧');
 }catch(err){console.error(err);notify('Image export failed in this browser. Try Chrome or Safari.')}finally{button.disabled=false;button.textContent=original}
}
render();showSaved();
