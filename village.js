import {dollSVG} from './doll.js';
import {rowoonShopSVG} from './rowoon-shop.js';

// Connected paths keep walkers out of the tents, pond and campfire.
export const WALK_NODES=[
 {x:350,y:417,links:[1,10]}, {x:468,y:403,links:[0,2,9]},
 {x:523,y:457,links:[1,3]}, {x:555,y:520,links:[2,4,11]},
 {x:661,y:557,links:[3,5]}, {x:755,y:507,links:[4,6]},
 {x:805,y:436,links:[5,7]}, {x:754,y:386,links:[6,8]},
 {x:650,y:353,links:[7,9]}, {x:530,y:363,links:[8,1]},
 {x:257,y:483,links:[0,11]}, {x:411,y:566,links:[3,10]}
];

const tree=(x,y,scale=1,type='pine')=>`<use href="#camp-${type}" transform="translate(${x} ${y}) scale(${scale})"/>`;
const flowers=(x,y,color='#fff8d3')=>`<g transform="translate(${x} ${y})" fill="${color}" stroke="none"><circle cx="-4" cy="-2" r="3.5"/><circle cx="4" cy="-2" r="3.5"/><circle cy="-7" r="3.5"/><circle cy="3" r="3.5"/><circle r="2.5" fill="#e7b55d"/></g>`;
export function campsiteSVG(){
 const forest=[[230,288,.95],[330,247,1.05],[430,253,.87],[505,245,1.02],[607,251,.94],[712,246,1.06],[811,256,.96],[925,276,1.07],[1017,343,1],[172,362,1.08],[1050,439,.85]];
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 760" class="camp-landscape" role="img" aria-label="푸른 바다 위 작은 숲속 캠핑장 섬. 텐트와 오두막, 로멍이가 운영하는 로운 상점, 모닥불과 연못이 있어요."><defs>
 <linearGradient id="camp-sea" x2="0" y2="1"><stop stop-color="#d8eee2"/><stop offset="1" stop-color="#a9d5ce"/></linearGradient>
 <linearGradient id="camp-grass" x2=".3" y2="1"><stop stop-color="#c4d59b"/><stop offset="1" stop-color="#9fbe82"/></linearGradient>
 <radialGradient id="camp-glow"><stop stop-color="#ffcd7b" stop-opacity=".65"/><stop offset="1" stop-color="#ffcd7b" stop-opacity="0"/></radialGradient>
 <g id="camp-pine" stroke="#587660" stroke-width="2" stroke-linejoin="round"><ellipse cy="4" rx="42" ry="12" fill="#66895c" opacity=".17" stroke="none"/><path d="M-8-37h16V2q-8 7-16 0Z" fill="#b8956a" stroke="#8f7959"/><path d="M0-157 35-101H21l26 42H29l29 43Q0 4-58-16l29-43h-18l26-42h-14Z" fill="#73977b"/><path d="m0-141 24 37m-34 23-25 27m41 9 26 25" fill="none" stroke="#a6bc91" opacity=".5"/><path d="M-33-99q33 13 66 0M-43-58q43 17 86 0" fill="none" stroke="#62896e"/></g>
 <g id="camp-round" stroke="#6f8d68" stroke-width="2"><ellipse cy="2" rx="44" ry="12" fill="#66895c" opacity=".16" stroke="none"/><path d="M-8-49h16V1q-8 7-16 0Z" fill="#b8956a" stroke="#8f7959"/><path d="M-42-60q-23-29 2-49-3-31 30-37 31-18 52 9 33 1 29 34 20 30-11 48-51 16-102-5Z" fill="#8eae80"/><path d="M-39-108q8-16 29-18m32 0q16 2 21 17" stroke="#b9cb9d" stroke-width="4" fill="none" stroke-linecap="round"/></g>
 <g id="camp-mushroom" stroke="#9e775c" stroke-width="1.5"><path d="M-3-7h6v9h-6Z" fill="#f8ead0"/><path d="M-12-7q1-18 12-18T12-7Z" fill="#cf8e7b"/><g fill="#fff1cf" stroke="none"><circle cx="-5" cy="-12" r="2"/><circle cx="3" cy="-17" r="2.5"/></g></g>
 </defs>
 <rect width="1200" height="760" fill="url(#camp-sea)"/>
 <g fill="none" stroke="#f1f8e9" stroke-width="3" stroke-linecap="round" opacity=".55" class="camp-ripples"><path d="M74 509q24 8 45 0m945 82q32 10 58 0M131 651q29 8 49 0m796 52q29 8 58 0M62 353q22 7 40 0m933-132q24 6 46 0"/></g>
 <ellipse cx="601" cy="460" rx="512" ry="239" fill="#759f8d" opacity=".12"/>
 <path d="M136 336Q111 250 266 198q169-72 355-26 190-45 357 40 133 69 114 188 71 131-86 211-160 112-385 78-197 46-366-32-169-48-156-167-33-100 37-154Z" fill="#e7d9ae" stroke="#a6b89b" stroke-width="3"/>
 <path d="M155 333q-16-73 119-119 170-67 347-24 185-43 344 41 108 62 97 171 59 115-68 188-164 105-373 71-191 43-351-26-153-49-143-145-23-94 28-157Z" fill="url(#camp-grass)" stroke="#8fae7c" stroke-width="2"/>
 <g fill="#e5e8bf" opacity=".26"><ellipse cx="575" cy="433" rx="370" ry="143"/><ellipse cx="345" cy="505" rx="118" ry="79"/></g>
 <path d="M257 483 350 417 468 403 523 457 555 520 661 557 755 507 805 436 754 386 650 353 530 363 468 403M555 520 411 566 257 483" fill="none" stroke="#d9ce9e" stroke-width="51" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M257 483 350 417 468 403 523 457 555 520 661 557 755 507 805 436 754 386 650 353 530 363 468 403M555 520 411 566 257 483" fill="none" stroke="#e8dcaf" stroke-width="43" stroke-linecap="round" stroke-linejoin="round"/>
 <g fill="#c8b987" opacity=".55">${[[350,435],[450,388],[543,486],[680,566],[766,482],[761,369],[583,346],[388,565],[288,487]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="2"/>`).join('')}</g>
 ${forest.map(([x,y,s],i)=>tree(x,y,s,i%3===0?'round':'pine')).join('')}
 <g transform="translate(283 347)" stroke="#9f885e" stroke-width="2" stroke-linejoin="round"><ellipse cy="36" rx="127" ry="28" fill="#66895c" opacity=".15" stroke="none"/><path d="m-106 29 96-137 105 137-40 26h-120Z" fill="#e5c26e"/><path d="m-10-108 24 132 81 5Z" fill="#f6d98a"/><path d="m-106 29 96-137 24 132Z" fill="#fff0c3"/><path d="m-10-108-27 145 51-13Z" fill="#b89152"/><path d="m-10-108 24 132h-51Z" fill="#6e8c7d"/><path d="m-106 29-17 11m218-11 22 11" stroke="#7d8967"/><path d="m-127 42 8-9m237 9-4-9" stroke="#8b7350"/><path d="M-75 11q5-21 21-38" stroke="#e6c685" stroke-width="2" fill="none"/></g>
 <g transform="translate(892 321)" stroke="#947d5c" stroke-width="2" stroke-linejoin="round"><ellipse cy="45" rx="111" ry="24" fill="#66895c" opacity=".15" stroke="none"/><path d="M-83-49H83v95H-83Z" fill="#d5b683"/><path d="M-76-30H76m-152 20H76m-152 20H76m-152 20H76" stroke="#c09d70"/><g data-part="cabin-roof"><path d="M-104-45 0-133 104-45Z" fill="#769b8d" stroke="#5e8074"/><path d="M0-133 104-45H78Z" fill="#6b8f80" stroke="none"/><path d="M-37-97h74m-95 19H58m-139 19H81" stroke="#96b1a0" stroke-width="1.5" opacity=".65"/><path d="M-104-45H104l-5 11H-99Z" fill="#638879" stroke="#5e8074"/></g><path d="M-15-16h40v62h-40Z" fill="#9d8567"/><circle cx="17" cy="19" r="3" fill="#e6ca87"/><rect x="-66" y="-14" width="32" height="31" rx="5" fill="#f3df9d"/><path d="M-50-13v30m-15-15h30" stroke="#b39a70"/><path d="M35 0h25v25H35Z" fill="#f3df9d"/><path d="M47 1v23" stroke="#b39a70"/><path d="M-23 47h56v9h-56Z" fill="#be9f73"/></g>
 ${rowoonShopSVG()}
 <g transform="translate(937 528)"><ellipse rx="103" ry="58" fill="#b1be83"/><ellipse cy="3" rx="91" ry="48" fill="#87bcb5" stroke="#78a69d" stroke-width="3"/><path d="M-55-4q45 13 94 0m-73 22q31 8 64 0" stroke="#bfe1cb" stroke-width="3" fill="none"/><ellipse cx="-48" cy="-6" rx="15" ry="6" fill="#b3ca8a"/><ellipse cx="42" cy="22" rx="13" ry="5" fill="#b3ca8a"/>${flowers(43,18,'#f8d8ca')}<g fill="#d0c6a2" stroke="#ada985" stroke-width="1.5"><ellipse cx="-75" cy="-29" rx="19" ry="12"/><ellipse cx="76" cy="-22" rx="14" ry="10"/><ellipse cx="65" cy="40" rx="19" ry="10"/></g></g>
 <g transform="translate(622 434)"><ellipse rx="98" ry="48" fill="url(#camp-glow)"/><g stroke="#9b8264" stroke-width="2" fill="#c8bc9a">${Array.from({length:9},(_,i)=>{const a=i*Math.PI*2/9;return `<ellipse cx="${Math.cos(a)*38}" cy="${Math.sin(a)*18}" rx="10" ry="7"/>`;}).join('')}</g><path d="m-27 1 50 13m-42 0L27 1" stroke="#8c6c4b" stroke-width="12" stroke-linecap="round"/><path d="m-27 1 50 13m-42 0L27 1" stroke="#b78b5a" stroke-width="5" stroke-linecap="round"/><g class="camp-fire"><path d="M-22-8q-10-24 6-39 2 18 10 12 2-18 13-32 0 27 14 34 21 36-6 45-27 8-37-20Z" fill="#df975c" stroke="#c38450" stroke-width="1.5"/><path d="M-9-4q-9-14 3-28 3 13 8 10l5-13q20 33-1 38-10 2-15-7Z" fill="#f8d58a"/></g></g>
 <g transform="translate(370 526) rotate(-10)"><path d="M-69-37H62v67H-69Z" fill="#dba39c" stroke="#bc867a" stroke-width="2"/><path d="M-63-33h119v59H-63Z" fill="none" stroke="#f9e5c0" stroke-width="3" stroke-dasharray="9 6"/><path d="M-60-14H53m-113 21H53m-85-38v54m29-54v54m29-54v54" stroke="#eed0b4" opacity=".6" stroke-width="3"/><ellipse cx="-16" cy="-5" rx="22" ry="11" fill="#f6e5bd" stroke="#c6ad85" stroke-width="2"/><circle cx="-17" cy="-8" r="8" fill="#c39369"/><path d="M20-24h23v24H20Z" fill="#b8cebd" stroke="#819e8b" stroke-width="2"/><path d="M43-19q13 0 11 10-2 6-11 5" fill="none" stroke="#819e8b" stroke-width="3"/></g>
 <g transform="translate(704 454) rotate(-20)" stroke="#9a7d57" stroke-width="2"><path d="M-38-8h76v17h-76Z" fill="#c9a576"/><path d="M-30 9v12m60-12v12" stroke-width="6"/><path d="M-33 0h66" stroke="#e3c28f"/></g>
 <g transform="translate(576 378) rotate(15)" stroke="#9a7d57" stroke-width="2"><path d="M-31-7h62V8h-62Z" fill="#c9a576"/><path d="M-24 8v11m48-11v11" stroke-width="5"/></g>
 <g transform="translate(749 266)" stroke="#a48e68" stroke-width="2"><path d="M-54-49v96m108-96v96"/><path d="M-54-44q54 26 108 0" fill="none"/><path d="m-43-40 10 23 13-16m9 3 12 23 11-23m10-2 15 17 10-25" fill="#e9b788"/><path d="m-20-33 9 3m23 0 10-2" stroke="#a7c7b3" stroke-width="4"/></g>
 <g transform="translate(261 584) rotate(-5)" stroke="#967b57" stroke-width="2"><path d="M-5-12H5v61H-5Z" fill="#b2946b"/><path d="M-75-43H73v44H-75Z" fill="#c6a573"/><path d="M-67-35H65v28H-67Z" fill="#75957b" stroke="none"/><text y="-16" text-anchor="middle" fill="#fff6d9" stroke="none" font-size="16" font-weight="700">로아 숲 캠핑장</text><path d="M-64-29h4m120 0h3" stroke="#e6ca95" stroke-width="3"/></g>
 <g stroke="#8f795a" stroke-width="2">${[[476,332],[842,384]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M0-44v67m0-65q20-7 20 7" fill="none"/><rect x="12" y="-34" width="17" height="24" rx="5" fill="#f4d58e"/><path d="M14-11h13m-12-21h11"/><path d="M20-30v14" stroke="#fff0bd" stroke-width="4"/></g>`).join('')}</g>
 ${[[175,442],[450,595],[820,591],[1011,474],[488,311],[741,318]].map(([x,y],i)=>`<use href="#camp-mushroom" transform="translate(${x} ${y}) scale(${i%2?.8:1})"/>`).join('')}
 ${[[189,492],[207,501],[445,334],[477,573],[503,584],[780,550],[805,561],[873,400],[946,398],[318,594],[721,609],[699,619],[218,351],[1012,491]].map(([x,y],i)=>flowers(x,y,i%3?'#fff8d3':'#edc0b1')).join('')}
 <g fill="none" stroke="#7f9f6a" stroke-width="2" stroke-linecap="round">${[[183,464],[476,609],[770,585],[843,330],[997,468],[331,603],[698,622]].map(([x,y])=>`<path d="M${x} ${y}q-9-12-12-6m12 6v-13m0 13q9-12 12-6"/>`).join('')}</g>
 ${tree(137,539,.8,'round')}${tree(1048,578,.77)}${tree(955,654,.7,'round')}
 <g class="camp-butterfly" transform="translate(517 294)" stroke="#c49576" stroke-width="1"><path d="M0 0q-14-20-17-3 1 13 17 3m0 0q14-20 17-3-1 13-17 3" fill="#f4d594"/><path d="M0-5V6"/></g>
 </svg>`;
}

export function mountVillage(getResidents){
 const dialog=document.querySelector('#village-dialog'),world=document.querySelector('#village-world');
 const layer=document.querySelector('#villagers'),pause=document.querySelector('#village-pause');
 world.insertAdjacentHTML('afterbegin',campsiteSVG());
 world.insertAdjacentHTML('beforeend','<button id="rowoon-shop" class="rowoon-shop" aria-label="로운 상점의 로멍이에게 인사하기" aria-expanded="false" aria-controls="rowoon-greeting"><span id="rowoon-greeting" class="rowoon-greeting" role="status" hidden>안녕하세요! 로운 상점의 로멍이에요 🐾</span></button>');
 const shop=document.querySelector('#rowoon-shop'),shopGreeting=document.querySelector('#rowoon-greeting');
 shop.addEventListener('click',()=>{shopGreeting.hidden=!shopGreeting.hidden;shop.setAttribute('aria-expanded',String(!shopGreeting.hidden));});
 let actors=[],frame=0,last=0,paused=false;
 const greetings=['안녕! 반가워 🌼','숲길 산책 중이야!','같이 캠핑하자!','여기 정말 포근해!'];
 const paint=actor=>{actor.element.style.left=`${actor.x/12}%`;actor.element.style.top=`${actor.y/7.6}%`;actor.element.style.zIndex=Math.round(actor.y);actor.element.querySelector('.villager-doll').style.setProperty('--facing',actor.facing);};
 const updatePause=()=>{pause.setAttribute('aria-pressed',String(paused));pause.textContent=paused?'산책 계속하기':'잠깐 쉬기';world.classList.toggle('village-paused',paused);};
 function tick(now){
  const dt=Math.min((now-last)/1000,.05);last=now;
  if(!paused&&!document.hidden)for(const a of actors){
   a.wait=Math.max(0,a.wait-dt);a.speech=Math.max(0,a.speech-dt);
   if(!a.speech)a.bubble.hidden=true;
   if(a.wait){a.element.classList.remove('walking');continue;}
   const target=WALK_NODES[a.target],dx=target.x-a.x,dy=target.y-a.y,distance=Math.hypot(dx,dy);
   if(distance<2){const links=target.links.filter(i=>i!==a.previous);a.previous=a.target;a.target=links[Math.floor(Math.random()*links.length)]??target.links[0];a.wait=1+Math.random()*3;a.element.classList.remove('walking');}
   else{const step=Math.min(distance,a.speed*dt);a.x+=dx/distance*step;a.y+=dy/distance*step;if(Math.abs(dx)>2)a.facing=dx>0?-1:1;a.element.classList.add('walking');paint(a);}
  }
  frame=requestAnimationFrame(tick);
 }
 document.querySelector('#village-open').addEventListener('click',()=>{
  cancelAnimationFrame(frame);layer.replaceChildren();actors=[];
  const residents=getResidents().slice(0,12);
  document.querySelector('#village-resident-count').textContent=`작은 친구 ${residents.length}명`;
  document.querySelector('#village-empty').hidden=residents.length>0;
  paused=matchMedia('(prefers-reduced-motion: reduce)').matches;pause.disabled=!residents.length;updatePause();
  residents.forEach((resident,i)=>{
   const nodeIndex=Math.floor(i*WALK_NODES.length/residents.length),node=WALK_NODES[nodeIndex],element=document.createElement('button');
   element.className='villager';element.setAttribute('aria-label',`${i+1}번째 친구에게 인사하기`);
   element.innerHTML=`<span class="villager-shadow"></span><span class="villager-doll">${dollSVG(resident.state)}</span><span class="villager-greeting" hidden></span>`;
   const actor={element,bubble:element.querySelector('.villager-greeting'),x:node.x,y:node.y,target:node.links[i%node.links.length],previous:nodeIndex,speed:13+Math.random()*9,wait:i*.4,speech:0,facing:1};
   element.addEventListener('click',()=>{actor.wait=3;actor.speech=3;actor.bubble.textContent=greetings[Math.floor(Math.random()*greetings.length)];actor.bubble.hidden=false;element.classList.remove('walking');});
   layer.append(element);actors.push(actor);paint(actor);
  });
  shopGreeting.hidden=true;shop.setAttribute('aria-expanded','false');
  dialog.showModal();
  const viewport=world.parentElement;
  viewport.scrollLeft=Math.max(0,(viewport.scrollWidth-viewport.clientWidth)/2);
  viewport.scrollTop=Math.max(0,(viewport.scrollHeight-viewport.clientHeight)*.35);
  last=performance.now();if(actors.length)frame=requestAnimationFrame(tick);
 });
 pause.addEventListener('click',()=>{paused=!paused;updatePause();});
 dialog.addEventListener('close',()=>{cancelAnimationFrame(frame);frame=0;actors=[];layer.replaceChildren();});
 document.querySelector('#village-go-create').addEventListener('click',()=>dialog.close());
}
