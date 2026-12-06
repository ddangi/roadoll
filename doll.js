export const SKINS = ['#ffe6cc','#ffdbb9','#edbb90','#dfa273','#cd8e61','#b57650','#925b40','#70432f'];
export const HAIR_COLORS = ['#754a30','#322c2a','#bd813d','#e0ad58','#a46655','#77718a'];
export const DEFAULT = {gender:1,skin:1,face:0,hair:2,hairColor:1,eyes:0,nose:0,mouth:1,top:-1,bottom:-1,dress:-1,shoes:-1,hat:-1};
export const CATEGORIES = {
 gender:{label:'성별',description:'어떤 친구를 만들어볼까?',names:['남자아이','여자아이'],icon:'face'},
 skin:{label:'피부색',description:'모두 소중한, 나만의 빛깔',names:['크림빛','복숭아빛','살구빛','꿀빛','카라멜빛','밤빛','초콜릿빛','코코아빛'],icon:'skin'},
 face:{label:'얼굴형',description:'동글동글, 말랑말랑 귀여운 얼굴',names:['동그란 얼굴','통통한 얼굴','갸름한 얼굴'],icon:'face'},
 hair:{label:'헤어',description:'오늘은 어떤 머리를 해볼까?',names:['보송 단발','산뜻 숏컷','찰랑 긴 머리','양갈래 머리','몽글 곱슬머리'],icon:'hair'},
 eyes:{label:'눈',description:'반짝이는 눈으로 세상을 바라봐!',names:['초롱초롱','동그란 눈','반달 눈웃음','졸린 눈','반짝 별눈','윙크','사랑스러운 눈','웃는 눈'],icon:'eyes'},
 nose:{label:'코',description:'작은 코 하나로 새로운 느낌!',names:['콩알 코','동그란 코','세모 코','작은 코','오똑한 코'],icon:'nose'},
 mouth:{label:'입',description:'지금 내 기분은 어떤 표정일까?',names:['방긋 미소','활짝 웃음','작은 입','고양이 입','놀란 입'],icon:'mouth'},
 top:{label:'상의',description:'좋아하는 상의를 골라 입어봐!',names:['데이지 티셔츠','줄무늬 니트','민트 후디'],icon:'shirt'},
 bottom:{label:'하의',description:'상의와 어울리는 하의를 찾아봐!',names:['데님 반바지','체크 스커트','멜빵바지'],icon:'pants'},
 dress:{label:'원피스',description:'한 벌로 완성하는 특별한 하루',names:['데이지 원피스','피크닉 원피스','별빛 원피스'],icon:'dress'},
 shoes:{label:'신발',description:'작은 발에 꼭 맞는 신발',names:['크림 운동화','분홍 메리제인','노란 장화'],icon:'shoes'},
 hat:{label:'모자',description:'마지막으로 귀여움을 더해봐!',names:['새싹 베레모','햇살 밀짚모자','토끼 모자'],icon:'hat'}
};
export function normalize(input={}) { input=input??{}; const s={...DEFAULT}; for(const key of Object.keys(s)){const v=input[key];const max=key==='hairColor'?HAIR_COLORS.length:CATEGORIES[key]?.names.length; if(Number.isInteger(v)&&v>=(['top','bottom','dress','shoes','hat'].includes(key)?-1:0)&&v<max)s[key]=v;} if(s.dress>=0){s.top=-1;s.bottom=-1;}return s; }
export function choose(state,key,value){const next=normalize({...state,[key]:value});if((key==='top'||key==='bottom')&&value>=0){next.dress=-1;next[key]=value;}return next;}
export function randomDoll(){const s={...DEFAULT};for(const key of Object.keys(CATEGORIES))s[key]=Math.floor(Math.random()*CATEGORIES[key].names.length);s.hairColor=Math.floor(Math.random()*HAIR_COLORS.length);if(Math.random()<.6)s.dress=-1;return normalize(s);}
export const icon=(name)=>{const shapes={
 face:'<rect x="5" y="4" width="14" height="16" rx="7"/><path d="M9 11v1m6-1v1m-6 3q3 3 6 0"/>',
 skin:'<path d="M12 3c-2 4-7 8-7 12a7 7 0 0 0 14 0c0-4-5-8-7-12Z"/><path d="m8 15 2 2"/>',
 hair:'<path d="M4 19V10a8 8 0 0 1 16 0v9l-4 1v-9q-5 1-6-4-1 5-6 5m4 5q4 4 8 0"/>',
 eyes:'<ellipse cx="7" cy="12" rx="4" ry="6"/><ellipse cx="17" cy="12" rx="4" ry="6"/><path d="M8 10v4m10-4v4"/>',
 nose:'<path d="m12 4-5 13q5 4 10 0L14 8"/>',mouth:'<path d="M3 10q9 13 18 0Z"/><path d="M8 17q4-4 8 0"/>',
 shirt:'<path d="m8 4-6 5 3 5 3-2v9h8v-9l3 2 3-5-6-5q-4 4-8 0Z"/>',
 pants:'<path d="M5 3h14l1 18h-6l-2-10-2 10H4Z"/><path d="M5 7h14"/>',
 dress:'<path d="m8 3-2 6 3 2-5 10h16l-5-10 3-2-2-6q-4 3-8 0Z"/>',
 shoes:'<path d="M5 6h5l2 7 8 2v5H3v-7Z"/><path d="M3 17h17m-9-7 3-1m-2 4 3-2"/>',
 hat:'<path d="M3 17h18M6 17V9q6-8 12 0v8M6 13h12"/>',
 album:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
 shuffle:'<path d="M3 6h3c5 0 7 12 12 12h3m-4-4 4 4-4 4M3 18h3c2 0 4-3 5-5m3-4c1-2 2-3 4-3h3m-4-4 4 4-4 4"/>',
 undo:'<path d="m9 4-6 6 6 5M3 10h11a6 6 0 0 1 0 12" transform="translate(1 -2)"/>',redo:'<path d="m15 4 6 6-6 5m6-5H10a6 6 0 0 0 0 12" transform="translate(-1 -2)"/>',
 reset:'<path d="M4 10a8 8 0 1 1 0 5m0-11v6h6"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',share:'<path d="M12 16V3m-5 5 5-5 5 5M5 13v8h14v-8"/>'};return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]||shapes.face}</svg>`;};
const INK = '#403832';
const flower=(x,y,r=5)=>`<g transform="translate(${x} ${y})" stroke="none"><g fill="#fffdf3">${[0,72,144,216,288].map(a=>`<ellipse cy="-${r*.7}" rx="${r*.43}" ry="${r*.7}" transform="rotate(${a})"/>`).join('')}</g><circle r="${r*.4}" fill="#edb957"/></g>`;

// Every feature shares the same head coordinate system, including the option previews.
export function eyesSVG(type){
 const eye=(x,flip=false)=>`<g transform="translate(${x} 170) scale(${flip?-1:1} 1)" stroke="none">${[
  '<ellipse rx="17" ry="21" fill="#fffdf8" stroke="#55443a" stroke-width="1.8"/><ellipse cy="2" rx="12.5" ry="17" fill="#4a4037"/><ellipse cy="4" rx="9" ry="13" fill="#272827"/><path d="M-7 13q7 7 14 0" stroke="#84725a" stroke-width="3" fill="none"/><ellipse cx="-4" cy="-7" rx="5" ry="6" fill="white"/><circle cx="5" cy="7" r="2.8" fill="white"/><path d="M-18-7q4-15 17-15" stroke="#403832" stroke-width="3.4" stroke-linecap="round" fill="none"/>',
  '<circle r="16" fill="#fffdf8" stroke="#55443a" stroke-width="1.7"/><ellipse cy="1" rx="11.5" ry="14" fill="#3d3931"/><ellipse cx="-4" cy="-5" rx="4.6" ry="5" fill="white"/><circle cx="5" cy="7" r="2.5" fill="white"/>',
  '<path d="M-14 4Q0-15 14 4" fill="none" stroke="#403832" stroke-width="4.5" stroke-linecap="round"/><path d="m-12 0-5-3" stroke="#403832" stroke-width="2.6" stroke-linecap="round"/>',
  '<ellipse rx="16" ry="18" fill="#fffdf8" stroke="#55443a" stroke-width="1.7"/><ellipse cy="5" rx="11" ry="12" fill="#383731"/><circle cx="-3" cy="3" r="3.3" fill="white"/><path d="M-16-3Q0-23 16-3Z" fill="#eaa99a"/><path d="M-16-3h32" stroke="#403832" stroke-width="2.7" stroke-linecap="round"/>',
  '<ellipse rx="16" ry="20" fill="#37342f" stroke="#403832" stroke-width="1.8"/><path d="m0-14 3.5 9 9 3.5-9 3.5-3.5 9-3.5-9-9-3.5 9-3.5Z" fill="#fff2bf"/><circle cx="8" cy="12" r="3" fill="white"/>',
  flip?'<path d="m-12-7 24 9-24 9" fill="none" stroke="#403832" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>':'<ellipse rx="16" ry="21" fill="#fffdf8" stroke="#55443a" stroke-width="1.8"/><ellipse cy="2" rx="11.5" ry="16.5" fill="#373731"/><ellipse cx="-4" cy="-6" rx="4.5" ry="5.5" fill="white"/><circle cx="5" cy="8" r="2.7" fill="white"/>',
  '<ellipse rx="16" ry="21" fill="#fffdf8" stroke="#55443a" stroke-width="1.8"/><ellipse cy="2" rx="12" ry="17" fill="#594b3d"/><ellipse cy="4" rx="8.5" ry="13" fill="#30302c"/><ellipse cx="-4" cy="-6" rx="5" ry="6" fill="white"/><circle cx="5" cy="8" r="3" fill="white"/><path d="M-15-11l-5-5m10 2-3-7" stroke="#403832" stroke-width="2.5" stroke-linecap="round"/>',
  '<path d="M-14-2q14 24 28 0" fill="none" stroke="#403832" stroke-width="4" stroke-linecap="round"/><path d="m-13 1-5-3" stroke="#403832" stroke-width="2.3" stroke-linecap="round"/>'
 ][type]}</g>`;
 return eye(114)+eye(186,true);
}
export function noseSVG(type){return `<g transform="translate(150 193)" stroke="none">${[
 '<path d="M-2.5 1q2.5-3 5 0" fill="none" stroke="#db9476" stroke-width="2.3" stroke-linecap="round"/>',
 '<ellipse rx="4" ry="3.4" fill="#e4a082"/>',
 '<path d="m0-4-4 7h8Z" fill="#dda081"/>',
 '<path d="M-2 1h4" stroke="#b87b60" stroke-width="1.8" stroke-linecap="round"/>',
 '<path d="M0-4q-2 4-3 6 3 2 6 0" fill="none" stroke="#c99070" stroke-width="1.7" stroke-linecap="round"/>'
 ][type]}</g>`;}
export function mouthSVG(type){return `<g transform="translate(150 213)" stroke-linecap="round" stroke-linejoin="round">${[
 '<path d="M-12-2q12 13 24 0" fill="none" stroke="#815044" stroke-width="2.8"/>',
 '<path d="M-15-4q15-4 30 0 1 19-15 19T-15-4Z" fill="#d66c57" stroke="#824a3c" stroke-width="2"/><path d="M-9 8q9-5 18 0-9 11-18 0" fill="#f39c82" stroke="none"/>',
 '<path d="M-4 1q4 2 8 0" stroke="#a06352" stroke-width="2.5" fill="none"/>',
 '<path d="M-13 0q6 9 13 0 6 9 13 0" stroke="#805347" stroke-width="2.5" fill="none"/>',
 '<ellipse ry="7" rx="5" fill="#a66353" stroke="#824a3c" stroke-width="1.8"/><ellipse cy="3" ry="2" rx="2.5" fill="#f2aa91" stroke="none"/>'
 ][type]}</g>`;}

function hairSVG(s,back){
 const common='fill="url(#hair)" stroke="#35312f" stroke-width="2.8" stroke-linejoin="round"';
 const line='fill="none" stroke="#252725" stroke-width="1.7" stroke-linecap="round" opacity=".45"';
 if(back)return [
  `<path d="M59 150Q48 62 126 48q83-18 115 55 10 24 5 65l2 69q-7 24-28 16l-12-13H88q-33 18-34-15Z" ${common}/><path d="M66 170q-8 48 6 70m159-70q11 49-4 70" ${line}/>`,
  `<path d="M63 168Q45 84 103 57q56-30 105 5 44 29 28 106l-15 36H79Z" ${common}/>`,
  `<path d="M59 148Q49 64 125 48q84-19 116 56 8 20 4 65l8 91q10 44-14 66l-11-22q2 24-13 32l-11-42H95l-15 41q-24-8-25-32-18-3-14-37Z" ${common}/><path d="M64 190q-1 80-10 104m23-80q0 71-10 102m170-126q0 81 7 111m-22-89q1 72 11 107" ${line}/>`,
  `<path d="M65 137q-25-21-41 3-15 28-5 63 7 27-1 61 22 5 30-17-2 29 13 30 26-39 14-94Zm170 0q25-21 41 3 15 28 5 63-7 27 1 61-22 5-30-17 2 29-13 30-26-39-14-94Z" ${common}/><path d="M61 159q-21 38-24 83m202-83q21 38 24 83" ${line}/><path d="M58 152q-4-84 68-104 88-22 116 69l-5 68H63Z" ${common}/><ellipse cx="61" cy="149" rx="10" ry="7" fill="#e3ad91"/><ellipse cx="239" cy="149" rx="10" ry="7" fill="#e3ad91"/>`,
  `<path d="M61 221q-24-6-19-29-20-17-6-38-15-25 6-41-3-27 24-37 6-30 37-26 22-22 49-8 30-13 49 10 32-2 41 29 26 10 21 37 21 20 5 42 11 24-10 42 2 28-28 29Z" ${common}/>`
 ][s.hair];
 return [
  `<path d="M59 169Q47 83 112 60q77-33 117 33 19 31 10 76l-15 20q3-56-29-88-3 28-24 40l2-27q-12 26-31 29l7-26q-16 27-35 25l9-23q-18 23-32 21l6-16q-17 20-21 55Z" ${common}/><path d="M75 130q11-40 46-56m89 55q-3-20-18-37M87 111q8-16 23-26" ${line}/><path d="M77 91q20-28 48-31" stroke="#fff" opacity=".12" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  `<path d="M61 172Q47 118 68 89l-4-13 25 1q13-25 40-23l9-13 23 12q40-6 63 28 26 32 14 90l-16 16-7-52q-20 2-36-24-1 20-25 30l5-22q-22 26-51 19l10-17q-22 13-33 40l-2 23Z" ${common}/><path d="M82 101q24-28 51-29m36-4q24 7 35 27" ${line}/><path d="M87 81q16-14 34-16" stroke="#fff" opacity=".12" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  `<path d="M59 174Q47 90 108 62q84-36 125 38 14 28 8 73l-17 17q-2-60-43-99-2 37-23 52l6-32q-12 30-35 34l9-28q-17 28-34 28l8-23q-26 20-34 65Z" ${common}/><path d="M73 136q11-43 45-63m97 70q-9-27-24-42" ${line}/><path d="M80 91q19-28 47-31" stroke="#fff" opacity=".12" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  `<path d="M59 169Q50 85 115 60q79-30 116 39 15 30 8 70l-15 15q-1-45-33-82-7 30-29 39l5-26q-15 27-35 27l8-26q-20 26-37 22l7-17q-24 22-31 59Z" ${common}/><path d="M77 122q12-33 43-47m88 48q-7-18-20-30" ${line}/>`,
  `<path d="M61 170q-19-11-14-31-11-22 8-36-3-23 19-30 4-25 29-24 18-20 40-10 25-12 42 7 28-3 36 23 26 7 24 32 23 16 10 39 4 20-15 30l-15-38q-15 6-29-13-8 16-26 13-10 17-29 6-18 11-31-8-22 7-29-12Z" ${common}/><path d="M65 103q10-8 16-3m13-27q12-9 21-3m24-14q11-4 20 4m24 10q13-2 18 10m23 17q8 7 5 16" ${line}/>`
 ][s.hair];
}

function legs(){return `<g fill="url(#skin)"><path d="M112 317h34l-4 66q-11 7-25 0Z"/><path d="M154 317h34l-5 66q-14 7-25 0Z"/></g><g fill="#fffaf0"><path d="m116 368 28 1-2 24-28-1Z"/><path d="m157 369 28-1 2 24-28 1Z"/></g><path d="M116 374h27m15 0h27" stroke="#d8cbbb" stroke-width="1.6"/>`;}

function arms(){const left=`<path d="M107 262q-8-5-13 5l-17 21-6 13-8 11q-4 6-1 8 3 2 7-4l-3 10q-1 5 3 5 3 0 6-8-1 9 3 9 3 0 5-10 0 7 3 6 5-2 5-14l-1-8 18-36q6-6-1-8Z"/><path d="m76 307-6 8m11-3-6 10" fill="none" stroke-width="1.1" opacity=".45"/>`;return `<g fill="url(#skin)">${left}<g transform="translate(300 0) scale(-1 1)">${left}</g></g>`;}

function clothes(s){
 let out='';
 const shirt='M111 242 91 260l13 17 12-8-5 51q39 8 78 0l-5-51 12 8 13-17-20-18-27-9h-24Z';
 if(s.dress<0){
  // Paint only the chosen garment; underlying pajama sleeves must not peek through.
  if(s.top<0)out+=`<path d="${shirt}" fill="url(#pajama)"/><path d="M136 234q14 17 28 0" fill="none" stroke="#c6ad8c" stroke-width="2.5"/><path d="M150 251v61" stroke="#cfb798" stroke-width="1.4"/>${[260,276,292].map(y=>`<circle cx="155" cy="${y}" r="1.8" fill="#c1a17d" stroke="none"/>`).join('')}`;
  if(s.bottom<0)out=`<path d="M111 313h78l-4 36q-13 4-28 0l-7-23-7 23q-15 4-28 0Z" fill="#f4e8d3"/><path d="M115 343h28m14 0h28" fill="none" stroke="#d3bd9e" stroke-width="1.4"/>`+out;
  if(s.top===0)out+=`<path d="${shirt}" fill="#f6d66f"/><path d="M136 234q14 17 28 0" fill="none" stroke="#b5954e" stroke-width="2.7"/><path d="M95 263l11 12m88 0 11-12m-92 38q37 7 74 0" fill="none" stroke="#c9aa59" stroke-width="1.4"/>${flower(150,281,16)}<circle cx="150" cy="281" r="5.6" fill="#f098a0" stroke="none"/>`;
  if(s.top===1)out+=`<path d="${shirt}" fill="#fbebce"/><path d="M115 265h70m-71 18h72m-73 18h74" fill="none" stroke="#92ad8d" stroke-width="8"/><path d="M136 234q14 18 28 0" fill="none" stroke="#ba9e72" stroke-width="3"/><path d="M113 314q37 7 74 0" fill="none" stroke="#bca785" stroke-width="1.4"/>`;
  if(s.top===2)out+=`<path d="${shirt}" fill="#a6cbb6"/><path d="M135 236q-17-12-22 7 7 24 37 16 30 8 37-16-5-19-22-7" fill="#c0ddc7"/><path d="m143 256-1 20m15-20 1 20" stroke="#fff5d9" stroke-width="2.5"/><path d="M130 294h40l-3 14h-34Z" fill="#89b49c" stroke="#6c8e7c" stroke-width="1.5"/>`;
  if(s.bottom===0)out+=`<path d="M110 313q40 8 80 0l-3 38q-13 6-31 2l-6-25-6 25q-18 4-31-2Z" fill="#91b8cc"/><path d="M112 319q38 7 76 0m-38 1v19m-27-17v11h10m44-11v11h-10" stroke="#587481" stroke-width="1.5" fill="none"/><path d="m113 344 31 2-1 9q-15 2-30-3Zm43 2 31-2v8q-15 5-30 3Z" fill="#bdd5df"/><circle cx="151" cy="321" r="2" fill="#e3bc79" stroke-width="1"/>`;
  if(s.bottom===1)out+=`<path d="M115 313h70l15 42q-50 12-100 0Z" fill="#d59d98"/><path d="m122 319-8 33m25-33-3 36m25-36 3 36m14-36 8 33M110 335h80m-83 14h86" stroke="#f8d6c0" stroke-width="4" fill="none"/><path d="M115 314h70" stroke="#9b6d64" stroke-width="6"/>`;
  if(s.bottom===2)out+=`<path d="M117 253h12v43h42v-43h12v47l7 17-5 42q-14 6-29 1l-6-29-6 29q-15 5-29-1l-5-42 7-17Z" fill="#a7bb8c"/><path d="M123 257v39m54-39v39" stroke="#d4dfb5" stroke-width="2.4"/><path d="M137 304h26v16q-13 7-26 0Z" fill="#8fa674" stroke="#65784d" stroke-width="1.5"/><circle cx="123" cy="298" r="3" fill="#efd49c"/><circle cx="177" cy="298" r="3" fill="#efd49c"/>`;
 }else{
  const color=['#f3d17d','#d7a09a','#a4b6d6'][s.dress];
  out+=`<path d="M112 243 94 259l12 16 12-9 4 24-20 64q48 14 96 0l-20-64 4-24 12 9 12-16-18-16-26-9h-24Z" fill="${color}"/><path d="M137 235q13 18 26 0" fill="none" stroke="#fff1d4" stroke-width="4"/><path d="M122 290h56" stroke="#fff0cd" stroke-width="3"/><path d="M107 350q43 12 86 0" fill="none" stroke="#8d785f" stroke-width="1.3" opacity=".5"/>`;
  if(s.dress===0)out+=[[130,266],[168,276],[126,316],[154,333],[179,319]].map(([x,y])=>flower(x,y,7)).join('');
  if(s.dress===1)out+=`<path d="M126 248v35m16-37v40m17-40v40m17-38v35m-52 30-9 35m28-36-3 38m17-38 3 38m12-38 12 36M118 261h64m-62 17h60m-61 35h62m-66 17h72m-76 17h80" fill="none" stroke="#f9e3d1" stroke-width="3"/><path d="m149 290-12-7v14l12-6 14 6v-14Z" fill="#fae7ce" stroke="#a37868" stroke-width="1.2"/>`;
  if(s.dress===2)out+=[[131,267],[170,277],[125,319],[152,332],[179,320]].map(([x,y])=>`<path d="m${x} ${y-6} 2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z" fill="#fff0bc" stroke="none"/>`).join('');
 }
 return out;
}

function shoes(s){
 if(s.shoes<0)return `<g fill="url(#skin)"><path d="M115 388h28v13q-10 10-31 4-5-7 3-17Z"/><path d="M157 388h28q8 10 3 17-21 6-31-4Z"/></g><path d="M116 401h10m48 0h10" fill="none" stroke="#c38f70" stroke-width="1"/>`;
 const pair=(shape)=>`${shape}<g transform="translate(300 0) scale(-1 1)">${shape}</g>`;
 if(s.shoes===0)return pair(`<path d="M114 382q12-5 28 1l1 17q4 10-6 13h-27q-9-2-4-13Z" fill="#fff9e9"/><path d="M118 383q9-4 18 0l2 14h-26Z" fill="#dfbd64" stroke-width="1.5"/><path d="m117 386 15 1m-17 4h18m-20 5h21" stroke="#fffaf0" stroke-width="2.4"/><path d="M107 402q18-6 35 0v6q-17 6-35 0Z" fill="#fffdf6" stroke-width="1.4"/><path d="M108 411h32" fill="none" stroke="#9d9582" stroke-width="1.2"/>`);
 if(s.shoes===1)return pair(`<path d="M114 387q13-6 28 1l1 13q3 10-8 12h-25q-10-3-5-12Z" fill="#d6989a"/><path d="M119 385h19l-1 12h-23Z" fill="#fff4e5" stroke-width="1.3"/><path d="m115 391 25 1" stroke="#ac7277" stroke-width="4"/><circle cx="115" cy="391" r="2.5" fill="#efcd80" stroke-width="1"/><path d="M107 408q15 6 34 0" stroke="#8d6769" stroke-width="2" fill="none"/>`);
 return pair(`<path d="M114 367q15 4 30 0l-2 33q4 10-7 13h-26q-10-3-5-14l10-9Z" fill="#ebc970"/><path d="M115 371q13 3 27 0" stroke="#fff0b5" stroke-width="4"/><path d="M105 406q16 6 36 0" stroke="#ab8d46" stroke-width="3" fill="none"/>`);
}

function hatSVG(s){return [
 `<path d="M65 109q-10-45 83-49 89 0 91 45-36 22-94 15Z" fill="#78937b"/><path d="M78 113q70 15 145-3" stroke="#5d7860" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M150 62V48" stroke="#5c785e" stroke-width="7" stroke-linecap="round"/><path d="M151 54q-22 4-22-13 22-2 22 13" fill="#aec897"/>`,
 `<ellipse cx="150" cy="113" rx="111" ry="23" fill="#d8b46d"/><path d="M81 107q4-62 69-63 64 1 69 63Z" fill="#ead095"/><path d="M83 94q67 18 134 0v13q-67 18-134 0Z" fill="#a9b88c"/><path d="M95 75q53 14 110 0m-114 9q60 15 118 0" stroke="#d9bc7d" stroke-width="2" fill="none"/>${flower(204,102,12)}`,
 `<path d="M91 82Q68 7 94 12q26-1 31 60m50 0q6-73 32-60 22 13-2 70" fill="#f5efe2" stroke="#655b4c" stroke-width="2"/><path d="M100 66q-15-38-6-40 11 3 16 41m82-1q17-36 13-40-12 3-15 41" fill="#e7b5ac"/><path d="M67 124Q54 59 150 58q96 1 83 66l-21 11q-8-27-62-27-54 0-62 27Z" fill="#f5efe2" stroke="#655b4c" stroke-width="2"/><circle cx="133" cy="86" r="3" fill="#716357"/><circle cx="167" cy="86" r="3" fill="#716357"/><path d="m146 95 4 3 4-3" stroke="#c8958b" stroke-width="3" fill="none"/>`
 ][s.hat]||'';}

function renderDollSVG(input,{viewBox='0 0 300 440',label='나의 로아돌 캐릭터'}={}){
 const s=normalize(input),skin=SKINS[s.skin],hair=HAIR_COLORS[s.hairColor];
 const face=[
  'M72 150Q70 91 150 91q80 0 78 59l-2 34q-3 53-76 57-73-4-76-57Z',
  'M69 151Q68 92 150 92q82 0 81 59l3 35q-2 54-84 57-82-3-84-57Z',
  'M77 150Q76 92 150 92q74 0 73 58v31q-3 41-73 62-70-21-73-62Z'
 ][s.face];
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="${label}"><defs><linearGradient id="skin" x2="0" y2="1"><stop stop-color="${skin}"/><stop offset="1" stop-color="${skin}"/></linearGradient><linearGradient id="hair" x2=".5" y2="1"><stop stop-color="${lighten(hair,.07)}"/><stop offset="1" stop-color="${hair}"/></linearGradient><linearGradient id="pajama" x2="0" y2="1"><stop stop-color="#fff3d9"/><stop offset="1" stop-color="#f3e2c5"/></linearGradient><radialGradient id="blush"><stop stop-color="#ed9484" stop-opacity=".55"/><stop offset="1" stop-color="#ed9484" stop-opacity="0"/></radialGradient><linearGradient id="faceShade"><stop stop-color="${skin}"/><stop offset="1" stop-color="${skin}"/></linearGradient></defs>
 <g stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
 <g data-part="hair-back" transform="translate(18 -20) scale(.88)">${hairSVG(s,true)}</g>
 <g data-part="body" transform="translate(-9 -73.3) scale(1.06 1.18)">${legs()}<path d="M138 224h24v29h-24Z" fill="${skin}"/>${arms()}${clothes(s)}${shoes(s)}</g>
 <g data-part="head" transform="translate(18 -20) scale(.88)"><g fill="${skin}"><ellipse cx="73" cy="176" rx="14" ry="20"/><ellipse cx="227" cy="176" rx="14" ry="20"/></g><path d="M75 167q-12-5-6 12l7 6m149-18q12-5 6 12l-7 6" fill="none" stroke="#bb886d" stroke-width="2"/><path d="${face}" fill="${skin}"/><g stroke="none"><ellipse cx="97" cy="202" rx="20" ry="14" fill="url(#blush)"/><ellipse cx="203" cy="202" rx="20" ry="14" fill="url(#blush)"/></g><path d="M99 139q13-9 27-2m48 0q14-7 27 2" fill="none" stroke="${hair}" stroke-width="2.8"/>${eyesSVG(s.eyes)}${noseSVG(s.nose)}${mouthSVG(s.mouth)}${hairSVG(s,false)}${s.gender===1&&s.hat<0?`<g transform="translate(222 143) rotate(15)" stroke="#966153" stroke-width="1.6"><path d="M0 0-10-7q-5 7 0 14Zm0 0 10-7q5 7 0 14Z" fill="#e5b3a0"/><circle r="3" fill="#f5d0b8"/></g>`:''}${s.hat===2?`<g transform="translate(0 18)">${hatSVG(s)}</g>`:hatSVG(s)}</g></g></svg>`;
}

export function thumbnail(key,i,state){
 const s={...state,[key]:i};
 if(key==='gender'){s.hair=i===0?1:2;s.hat=-1;}
 // Preview each feature without an unrelated hat, fringe or outfit covering it.
 if(['face','hair','eyes','nose','mouth'].includes(key))s.hat=-1;
 if(key==='face')s.hair=1;
 if(['top','bottom'].includes(key))s.dress=-1;
 const views={gender:'43 18 214 209',face:'65 65 170 143',hair:'22 10 256 278',eyes:'90 110 120 65',nose:'134 140 32 25',mouth:'128 156 44 34',top:'76 192 148 119',bottom:'91 266 118 96',dress:'82 196 136 156',shoes:'91 350 118 70',hat:'30 -26 240 155'};
 if(key==='hat')s.hair=1;
 return dollSVG(s,{viewBox:views[key]||'0 0 300 440',label:CATEGORIES[key].names[i]});
}

let svgSequence=0;
function lighten(hex,amount=.15){return '#'+hex.slice(1).match(/../g).map(v=>Math.round(parseInt(v,16)*(1-amount)+255*amount).toString(16).padStart(2,'0')).join('');}
export function dollSVG(input,options){const suffix=`d${++svgSequence}`;return renderDollSVG(input,options).replace(/id="(skin|hair|pajama|blush|faceShade)"/g,(_,id)=>`id="${id}-${suffix}"`).replace(/url\(#(skin|hair|pajama|blush|faceShade)\)/g,(_,id)=>`url(#${id}-${suffix})`);}
