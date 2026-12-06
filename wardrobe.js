// Additional vector styles share the original doll's head and body coordinates.
const flower=(x,y,r=6)=>`<g transform="translate(${x} ${y})" stroke="none">${[0,72,144,216,288].map(a=>`<ellipse cy="-${r*.65}" rx="${r*.42}" ry="${r*.65}" transform="rotate(${a})" fill="#fff9e8"/>`).join('')}<circle r="${r*.35}" fill="#eabf62"/></g>`;
const star=(x,y,r=7,color='#fff0ba')=>`<path d="m${x} ${y-r} ${r*.3} ${r*.65} ${r*.7} ${r*.1}-${r*.5} ${r*.5} ${r*.15} ${r*.75}-${r*.65}-${r*.35}-${r*.65} ${r*.35} ${r*.15}-${r*.75}-${r*.5}-${r*.5} ${r*.7}-${r*.1}Z" fill="${color}" stroke="none"/>`;
const longTop='M112 242 94 259 71 299 88 308 114 269 111 320Q150 328 189 320L186 269 212 308 229 299 206 259 188 242 162 233H138Z';
const shortTop='M111 242 91 260l13 17 12-8-5 51q39 8 78 0l-5-51 12 8 13-17-20-18-27-9h-24Z';
const shortDress='M112 243 94 259l12 16 12-9 4 24-20 64q48 14 96 0l-20-64 4-24 12 9 12-16-18-16-26-9h-24Z';
const longDress='M112 243 94 259 71 299 88 308 118 266 122 290 102 354Q150 368 198 354L178 290 182 266 212 308 229 299 206 259 188 243 162 234H138Z';
const cuffs=color=>`<path d="m73 294 17 9-3 7-17-9Zm154 0-17 9 3 7 17-9Z" fill="${color}" stroke-width="1.4"/>`;
const neck=color=>`<path d="M136 234q14 17 28 0" stroke="${color}" stroke-width="3" fill="none"/>`;
const pair=shape=>`${shape}<g transform="translate(300 0) scale(-1 1)">${shape}</g>`;

export function extraMouth(type){return [
 '<path d="M-15-3q15 3 30 0-2 17-15 17T-15-3Z" fill="#fff8ec" stroke="#895244" stroke-width="2"/><path d="M-13 3h26" fill="none" stroke="#c9a596" stroke-width="1.2"/>',
 '<path d="M-12-2q12 14 24 0" stroke="#895244" stroke-width="2.6" fill="none"/><path d="M0 5h10v6q-5 8-10 0Z" fill="#ed9b98" stroke="#a66b65" stroke-width="1.6"/><path d="M5 6v5" stroke="#c57d7b" stroke-width="1.2"/>',
 '<path d="M-4-6q14 0 3 6 11 6-3 6" stroke="#a16159" stroke-width="2.7" fill="none"/>'
 ][type-5]||'';}

export function extraHair(s,back){
 const common='fill="url(#hair)" stroke="#35312f" stroke-width="2.8" stroke-linejoin="round"';
 const line='fill="none" stroke="#252725" stroke-width="1.7" stroke-linecap="round" opacity=".45"';
 const cap=`<path d="M61 172Q47 83 111 57q81-30 123 43 13 29 5 73l-17 26H79Z" ${common}/>`;
 const swept=`<path d="M61 172Q48 87 113 60q79-30 120 40 15 28 6 72l-16 14-8-47q-34-9-54-41-10 27-30 38l7-23q-19 23-39 22l9-20q-23 20-30 66Z" ${common}/><path d="M77 127q11-35 44-53m82 50q-17-16-27-33" ${line}/>`;
 const style=s.hair-6;
 if(style===0)return back?`<ellipse cx="150" cy="53" rx="36" ry="29" ${common}/><path d="M126 49q18-19 40-3m-38 15q21 11 43-3" ${line}/>${cap}`:swept;
 if(style===1)return back?`<circle cx="58" cy="76" r="31" ${common}/><circle cx="242" cy="76" r="31" ${common}/><path d="M43 69q20-17 32 4-19 22-31 7m182-11q20-17 32 4-19 22-31 7" ${line}/>${cap}`:`${swept}<path d="M73 120q10-21 27-30m127 30q-10-21-27-30" ${line}/>`;
 if(style===2){
  const braid=[0,1,2,3,4,5].map(i=>`<ellipse cx="${244+(i%2?4:-3)}" cy="${167+i*21}" rx="16" ry="17" transform="rotate(${i%2?-22:22} ${244+(i%2?4:-3)} ${167+i*21})" ${common}/>`).join('');
  return back?`${braid}<path d="m245 281-8 20q12 5 22-2l-9-18Z" ${common}/><path d="m235 279 20 1-1 7-18-1Z" fill="#b38e6c" stroke="#805f49" stroke-width="1.4"/>${cap}`:swept;
 }
 if(style===3)return back?`<path d="M57 151Q45 66 124 48q86-19 120 64 12 37 0 73 26 26 4 53 26 29 3 51 13 29-13 46-16 17-30-1l-12-39h-92l-10 40q-21 23-39-1-24-17-11-44-20-22 1-51-22-24-1-53Z" ${common}/><path d="M66 182q-16 28 0 51t0 50q-9 18 2 33m167-134q16 28 0 51t0 50q9 18-2 33" ${line}/>`:`<path d="M59 175Q48 89 111 60q81-33 123 41 13 28 6 74l-16 13q-1-51-35-85-11 30-36 39l8-29q-20 30-40 29l10-27q-36 27-52 65Z" ${common}/><path d="M77 122q9-30 40-47m92 51-20-30" ${line}/>`;
 if(style===4)return back?`<path d="M57 151Q45 66 124 48q86-19 120 64 12 38 0 68 20 24 1 42 11 25-15 32-20 15-33-9h-94q-18 24-37 7-25-9-14-32-17-19 3-42Z" ${common}/><path d="M66 176q-10 18 1 34t0 31m168-65q10 18-1 34t0 31" ${line}/>`:`<path d="M60 171Q47 87 112 60q79-31 121 40 14 28 7 72l-16 16q-4-38-34-73-13 21-32 24l7-24q-21 28-42 25l9-23q-35 26-53 65Z" ${common}/><path d="M78 121q11-30 40-46m91 49-17-24" ${line}/>`;
 return back?`<path d="M63 169Q47 83 114 55q81-23 121 43 15 31 3 74l-16 21H79Z" ${common}/>`:`<path d="M62 174 54 135 60 102 50 83 78 85 86 57 111 67 133 40 151 61 180 45 188 67 219 65 216 87 241 98 236 124 244 147 226 183 213 137 198 141 184 120 173 139 151 118 134 141 116 125 94 141 84 135 79 180Z" ${common}/><path d="m87 101 22-14 21 5m29-8 18-10m14 29 17-3" ${line}/>`;
}

export function extraClothes(s){
 let out='';
 if(s.dress>=6){
  if(s.dress===6)out+=`<path d="${shortDress}" fill="#fff1d3"/>${neck('#c5ab83')}<path d="M125 249h13v40h24v-40h13v43l19 63q-44 12-88 0l19-63Z" fill="#e8b18f"/><path d="M136 303h28v18q-14 7-28 0Z" fill="#f2c5a6" stroke="#bd896c" stroke-width="1.3"/><circle cx="131" cy="289" r="3" fill="#fff1cb"/><circle cx="169" cy="289" r="3" fill="#fff1cb"/>`;
  if(s.dress===7)out+=`<path d="${longDress}" fill="#c98696"/>${cuffs('#a66b7c')}${neck('#fff3d8')}<path d="M122 290h56" stroke="#f7dfb7" stroke-width="4"/>${[[130,267],[170,275],[123,319],[149,334],[179,320]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fff4de" stroke="none"/>`).join('')}<path d="m150 288-12-6v13l12-6 12 6v-13Z" fill="#f9e2bd" stroke="#9e6b7a" stroke-width="1"/>`;
  if(s.dress===8)out+=`<path d="${shortDress}" fill="#a9cbd8"/><path d="M134 234 120 247l20 18 10-18 10 18 20-18-14-13-16 13Z" fill="#fff8e4" stroke="#7196a7" stroke-width="1.4"/><path d="m142 261 8 8 8-8-4 23h-8Z" fill="#dd9a89" stroke="#a6786c" stroke-width="1"/><path d="M123 291h54m-69 57q42 12 84 0" stroke="#fff4dd" stroke-width="4" fill="none"/>`;
  return out;
 }
 if(s.top===6)out+=`<path d="${shortTop}" fill="#c2c2e0"/>${neck('#9596bd')}<path d="m135 281 1-15 10 6q4-2 8 0l10-6 1 15q-2 16-15 16t-15-16Z" fill="#fff1d7" stroke="#938397" stroke-width="1.4"/><g stroke="#706075" stroke-width="1.8" fill="none"><path d="M142 281v2m16-2v2m-10 5 2 2 2-2m-12 0h-5m25 0h5"/></g>`;
 if(s.top===7)out+=`<path d="${longTop}" fill="#80aeb0"/>${cuffs('#fff0d5')}${neck('#fff0d5')}<path d="M150 246v67m-37 1q37 7 74 0" stroke="#fff0d5" stroke-width="4" fill="none"/><path d="M122 293h16m24 0h16" stroke="#4e7c83" stroke-width="2"/>${star(129,270,10)}<circle cx="153" cy="277" r="2" fill="#e5bd70" stroke="none"/>`;
 if(s.top===8)out+=`<path d="${shortTop}" fill="#b7d7e4"/><path d="M134 234 120 247l20 18 10-18 10 18 20-18-14-13-16 13Z" fill="#fff8e4" stroke="#7196a7" stroke-width="1.4"/><path d="m142 261 8 8 8-8-4 23h-8Z" fill="#d99f88" stroke="#a6786c" stroke-width="1"/><path d="M113 309q37 8 74 0" stroke="#7398ab" stroke-width="4" fill="none"/>`;
 if(s.bottom===6)out+=`<path d="M115 314h70l16 44q-51 12-102 0Z" fill="#bab2d5"/><path d="m124 320-10 35m25-35-3 39m25-39 3 39m13-39 10 35" stroke="#9185b5" stroke-width="2"/><path d="M115 315h70" stroke="#867aa8" stroke-width="5"/>`;
 if(s.bottom===7)out+=`<path d="M111 314q39 7 78 0l-3 44q-13 4-30 1l-6-28-6 28q-17 3-30-1Z" fill="#8199a5"/><path d="M113 321q37 7 74 0m-37 2v13" stroke="#4e6876" stroke-width="1.5" fill="none"/><path d="M116 337h22v14h-22Zm46 0h22v14h-22Z" fill="#99b0b7" stroke="#5d7a85" stroke-width="1.3"/><path d="M116 341h22m24 0h22" stroke="#5d7a85" stroke-width="1.3"/>`;
 if(s.bottom===8)out+=`<path d="M111 314q39 7 78 0l-3 70q-13 4-29 0l-7-53-7 53q-16 4-29 0Z" fill="#dfc47c"/><path d="M113 321q37 7 74 0m-37 2v14" stroke="#a48b4e" stroke-width="1.5" fill="none"/><path d="m121 333 1 42m10-42 1 42m34-42-1 42m11-42-1 42" stroke="#c2a563" stroke-width="1.2"/><path d="M114 377h29v7h-29Zm43 0h29v7h-29Z" fill="#f1d994" stroke-width="1.2"/>`;
 return out;
}

export function extraShoes(s,skin){
 if(s.shoes===5)return pair(`<path d="M114 382q12-5 28 1l1 17q4 10-6 13h-27q-9-2-4-13Z" fill="#c7b8e1"/><path d="m116 386 21 1 1 5-24-1Zm-3 8 26 1 1 5-29-1Z" fill="#eee5f7" stroke="#8c7da5" stroke-width="1.2"/><path d="M107 404q18-5 35 0v5q-17 5-35 0Z" fill="#fff9eb" stroke-width="1.3"/>`);
 if(s.shoes===6)return pair(`<path d="M114 388q14-6 28 1v13q3 10-9 11h-23q-9-2-5-12Z" fill="#9bc9b6"/><path d="M119 387h18l2 17q-15 6-29-1Z" fill="${skin}" stroke="#6c9e8c" stroke-width="1.2"/><path d="m116 390 23 2 1 5-26-2Zm-6 11 32 1-1 5q-17 4-33 0Z" fill="#bfe0cb" stroke="#6c9e8c" stroke-width="1.4"/><circle cx="138" cy="393" r="2" fill="#f1d9a2" stroke-width="1"/>`);
 return pair(`<path d="M114 373q14 3 29 0l-1 27q4 10-7 13h-26q-10-3-5-14l10-9Z" fill="#be7d79"/><path d="M115 377h27m-28 6h28" stroke="#e1aaa0" stroke-width="2.5"/><path d="M106 406q17 5 36 0v5q-18 4-36 0Z" fill="#82655d" stroke-width="1.4"/><path d="M121 389h14m-15 5h15" stroke="#fff0d7" stroke-width="1.7"/>`);
}

export function extraHat(s){return [
 `<path d="M52 112Q53 28 150 28q94 0 97 84-94 29-195 0Z" fill="#9bb9d7"/><path d="M151 30v72m-54-60q-21 32-19 66" fill="none" stroke="#779bbd" stroke-width="1.5"/><path d="M56 113q86 20 179-5 51 3 54 23-75 19-143 1-48 5-90-7Z" fill="#7497ba"/>${star(150,78,15,'#fff3ca')}`,
 `<path d="M65 97 78 38q72-20 144 0l13 59 25 35q-110 28-220 0Z" fill="#9fc9ca"/><path d="M65 97q85 17 170 0l8 12q-93 19-186 0Z" fill="#d1e6db" stroke="#80a9ad" stroke-width="1.5"/><path d="M51 127q98 25 198 0" stroke="#80a9ad" stroke-width="1.5" fill="none"/>${flower(188,69,11)}`,
 `<circle cx="150" cy="37" r="11" fill="#d48e99"/><path d="M52 112Q53 42 150 42q97 0 98 70Z" fill="#e8adb4"/><path d="M72 99q-1-24 14-38m15 40q-1-34 15-47m16 48V48m20 54V47m20 55q2-34-10-48m30 47q1-29-10-43m31 40q-1-21-11-34" fill="none" stroke="#cf929f" stroke-width="2"/><path d="M52 108q98 26 196 0l-2 23q-96 26-192 0Z" fill="#f3cad0"/>${flower(201,123,9)}`
 ][s.hat-3]||'';}
