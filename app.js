import {DEFAULT,CATEGORIES,HAIR_COLORS,SKINS,normalize,choose,randomDoll,dollSVG,thumbnail,icon} from './doll.js';
import {mountVillage} from './village.js';
const $=s=>document.querySelector(s);
const STATE_KEY='roadoll.character.v1',ALBUM_KEY='roadoll.album.v1';
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}};
let state=normalize(read(STATE_KEY,DEFAULT)),mode='face',category='skin',history=[{...state}],historyIndex=0;
let album=read(ALBUM_KEY,[]);album=Array.isArray(album)?album.filter(x=>x&&typeof x.id==='string'&&x.state).slice(0,12).map(x=>({...x,state:normalize(x.state)})):[];
let exportState={...state},toastTimer;
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3500);}
function persist(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
['undo','redo','reset'].forEach(id=>$('#'+id).innerHTML=icon(id));
function setState(next,record=true){state=normalize(next);if(record){history=history.slice(0,historyIndex+1);history.push({...state});if(history.length>60)history.shift();historyIndex=history.length-1;}if(!persist(STATE_KEY,state))toast('이 브라우저는 자동 보관을 지원하지 않아요. 이미지로 저장해 주세요.');render();}
function render(){
 $('#character').innerHTML=dollSVG(state);
 $('#undo').disabled=historyIndex===0;$('#redo').disabled=historyIndex===history.length-1;
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.mode===mode)));
 const keys=mode==='face'?['gender','skin','face','hair','eyes','nose','mouth']:['top','bottom','dress','shoes','hat'];
 $('#categories').innerHTML=keys.map(k=>`<button class="category" data-category="${k}" aria-pressed="${category===k}"><span class="category-icon">${icon(CATEGORIES[k].icon)}</span>${CATEGORIES[k].label}</button>`).join('');
 const cat=CATEGORIES[category];$('#category-title').textContent=cat.label;$('#category-description').textContent=cat.description;
 $('#option-count').textContent=`${cat.names.length}가지 ${category==='skin'?'빛깔':'스타일'}`;
 const none=mode==='clothes'?`<button class="option" data-choice="-1" aria-label="${cat.label} 벗기" aria-pressed="${state[category]===-1}"><span class="option-art"><svg viewBox="0 0 80 60" aria-hidden="true"><circle cx="40" cy="30" r="18" fill="none" stroke="#cad3c2" stroke-width="2"/><path d="m27 43 26-26" stroke="#cad3c2" stroke-width="2"/></svg></span><span class="option-label">${['top','bottom','dress'].includes(category)?'기본 내복':'벗기'}</span></button>`:'';
 $('#options').innerHTML=none+cat.names.map((name,i)=>`<button class="option" data-choice="${i}" aria-label="${name}" aria-pressed="${state[category]===i}"><span class="option-art">${category==='skin'?`<span class="skin-swatch" style="background:${SKINS[i]}"></span>`:thumbnail(category,i,state)}</span><span class="option-label">${name}</span></button>`).join('');
 $('#color-section').hidden=category!=='hair';
 $('#hair-colors').innerHTML=HAIR_COLORS.map((c,i)=>`<button class="color-choice" data-color="${i}" aria-label="${['초콜릿 갈색','차콜 검정','밤 갈색','꿀빛 금발','로즈 브라운','라벤더 회색'][i]} 머리" aria-pressed="${state.hairColor===i}" style="background:${c}"></button>`).join('');
 $('#tip-text').textContent=mode==='clothes'?'모든 옷은 누구나 입을 수 있어! 원피스는 상·하의와 바꿔 입어요.':'정답은 없어. 네가 좋아하는 모습이 가장 멋져!';
 $('#album-count').textContent=album.length;
}
$('.mode-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-mode]');if(!b)return;mode=b.dataset.mode;category=mode==='face'?'skin':'top';render();});
// Standard left/right keyboard navigation complements the large touch targets.
$('.mode-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?'face':e.key==='End'?'clothes':mode==='face'?'clothes':'face';$('#mode-'+next).click();$('#mode-'+next).focus();});
$('#categories').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;category=b.dataset.category;render();$('#categories').querySelector(`[data-category="${category}"]`).focus({preventScroll:true});});
$('#options').addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(!b)return;const value=Number(b.dataset.choice);let next=choose(state,category,value);if(category==='gender'&&value!==state.gender)next.hair=value===0?1:0;setState(next);$('#options').querySelector(`[data-choice="${value}"]`).focus({preventScroll:true});});
$('#hair-colors').addEventListener('click',e=>{const b=e.target.closest('[data-color]');if(b){const v=Number(b.dataset.color);setState({...state,hairColor:v});$('#hair-colors').querySelector(`[data-color="${v}"]`).focus({preventScroll:true});}});
$('#undo').onclick=()=>{if(historyIndex>0)setState(history[--historyIndex],false);};$('#redo').onclick=()=>{if(historyIndex<history.length-1)setState(history[++historyIndex],false);};
$('#random').onclick=()=>{setState(randomDoll());toast('짜잔! 새로운 친구를 만났어.');};
$('#reset').onclick=()=>$('#reset-dialog').showModal();$('#reset-confirm').onclick=()=>{setState(DEFAULT);$('#reset-dialog').close();toast('처음 모습으로 돌아왔어!');};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$('#'+b.dataset.close).close());
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
let pngPromise;
$('#save').onclick=()=>{
 exportState={...state};const item={id:globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random()}`,date:new Date().toISOString(),state:{...state}};
 const duplicate=album.find(x=>JSON.stringify(x.state)===JSON.stringify(state));
 let message='보관함에 저장했어. 이미지로도 간직해봐!';
 if(!duplicate){if(album.length>=12)message='보관함이 가득 찼어. 이미지를 다운로드하거나, 보관함에서 친구를 지워줘.';else{const next=[item,...album];if(persist(ALBUM_KEY,next))album=next;else message='브라우저에 보관하지 못했어. 이미지로 다운로드해서 간직해줘.';}}
 else message='이미 보관함에 있는 친구야. 이미지로도 간직해봐!';
 $('#save-message').textContent=message;$('#album-count').textContent=album.length;$('#saved-preview').innerHTML=dollSVG(exportState);
 $('#share').hidden=true;$('#save-dialog').showModal();
 // Prepare while the dialog opens so Android sharing keeps the user's tap activation.
 pngPromise=createPNG(exportState).then(blob=>{const f=new File([blob],'roadoll.png',{type:'image/png'});$('#share').hidden=!(navigator.canShare?.({files:[f]}));return blob;});pngPromise.catch(()=>toast('이미지 준비에 실패했어요. 다시 저장해 주세요.'));
};
export async function createPNG(s){
 const svg=dollSVG(s,{viewBox:'-55 -45 410 545'}).replace('<defs>','<rect x="-55" y="-45" width="410" height="545" fill="#edf3e2"/><circle cx="150" cy="175" r="170" fill="#f7f9ee"/><ellipse cx="150" cy="415" rx="91" ry="10" fill="#d6e1c4"/><defs>');
 const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
 try{const image=new Image();image.src=url;await image.decode();const canvas=document.createElement('canvas');canvas.width=1230;canvas.height=1635;const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas unavailable');ctx.drawImage(image,0,0,1230,1635);return await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('PNG export failed')),'image/png'));}finally{URL.revokeObjectURL(url);}
}
async function downloadPNG(blob){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`roadoll-${new Date().toISOString().slice(0,10)}-${Date.now()}.png`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);toast('이미지를 다운로드했어! 다운로드 폴더를 확인해봐.');}
$('#download').onclick=async()=>{const b=$('#download');b.disabled=true;try{await downloadPNG(await pngPromise);}catch{toast('이미지를 만들지 못했어요. 저장 창을 닫고 다시 시도해 주세요.');}finally{b.disabled=false;}};
$('#share').onclick=async()=>{try{const blob=await pngPromise;await navigator.share({files:[new File([blob],'roadoll.png',{type:'image/png'})],title:'나의 작은 로아돌'});}catch(e){if(e.name!=='AbortError')toast('공유할 수 없어요. PNG 이미지 다운로드를 이용해 주세요.');}};
function renderAlbum(){
 $('#album-total').textContent=`(${album.length})`;
 $('#album-grid').innerHTML=album.length?album.map((item,i)=>`<div class="album-card"><button class="album-restore" data-restore="${i}" aria-label="${i+1}번째 친구 다시 꾸미기">${dollSVG(item.state)}<span class="album-date">${validDate(item.date)}</span></button><button class="album-delete" data-delete="${i}" aria-label="${i+1}번째 친구 보관함에서 삭제">삭제</button></div>`).join(''):'<div class="album-empty"><div class="empty-art">✿</div>아직 친구가 없어요.<br><br>캐릭터를 꾸미고 저장해봐!</div>';
 $('#album-count').textContent=album.length;
}
function validDate(date){const d=new Date(date);return Number.isNaN(d.getTime())?'나의 친구':d.toLocaleDateString('ko-KR');}
$('#album-open').onclick=()=>{renderAlbum();$('#album-dialog').showModal();};
$('#album-grid').addEventListener('click',e=>{const restore=e.target.closest('[data-restore]'),del=e.target.closest('[data-delete]');if(restore){setState(album[Number(restore.dataset.restore)].state);$('#album-dialog').close();toast('친구를 불러왔어. 다시 꾸며볼까?');}if(del){const n=Number(del.dataset.delete);const old=album;album=album.filter((_,i)=>i!==n);if(!persist(ALBUM_KEY,album)){album=old;toast('삭제하지 못했어요. 브라우저 저장 공간을 확인해 주세요.');}renderAlbum();}});
mountVillage(()=>album);
render();
