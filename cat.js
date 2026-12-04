/* Live cat drawing: every look the cat studio can make. */
(function(){
const OUT='#74504C',EYE='#3B2A24',BLUSH='#F6A4B4';
const BODY='M-60,-34 C-64,-96 -56,-146 0,-146 C56,-146 64,-96 60,-34 C58,-6 36,0 0,0 C-36,0 -58,-6 -60,-34 Z';
const e=(cx,cy,rx,ry,f,s,w,x)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}"${s?` stroke="${s}" stroke-width="${w||2.6}"`:''} ${x||''}/>`;
const p=(d,f,s,w,x)=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w||2.6}" stroke-linecap="round" stroke-linejoin="round"`:''} ${x||''}/>`;
const heart=(x,y,sc,f)=>`<g transform="translate(${x},${y}) scale(${sc})">${p('M0,6 C-14,-4 -10,-16 0,-9 C10,-16 14,-4 0,6Z',f,OUT,2)}</g>`;

const BREEDS={
 ragdoll:{name:'Ragdoll',fur:'#F7F1E8',belly:'#FFFFFF',pattern:'points',pc:'#9A8070',eyes:'big',eyeColor:'#7FB8E8',tail:'fluffy',fluffy:true,paws:'white'},
 siamese:{name:'Siamese',fur:'#F3E3C9',belly:'#FFF7EA',pattern:'points',pc:'#6E5446',eyes:'sparkle',eyeColor:'#6FA8DC',tail:'long',fluffy:false,paws:'pattern'},
 calico:{name:'Calico',fur:'#FFFFFF',belly:'#FFF4E6',pattern:'calico',pc:'#F2A65A',pc2:'#5B4B45',eyes:'dot',tail:'long',paws:'same'},
 tuxedo:{name:'Tuxedo',fur:'#4A4550',belly:'#FFFFFF',pattern:'tuxedo',pc:'#FFFFFF',eyes:'dot',tail:'long',paws:'white'},
 orange:{name:'Orange Tabby',fur:'#F6C08A',belly:'#FFF4E6',pattern:'tabby',pc:'#E09B5E',eyes:'dot',tail:'long',paws:'same'},
 grey:{name:'Grey Tabby',fur:'#B9BCC8',belly:'#F3F3F7',pattern:'tabby',pc:'#8E91A3',eyes:'dot',tail:'curl',paws:'white'},
 black:{name:'Black Cat',fur:'#3E3A44',belly:'#3E3A44',pattern:'none',pc:'#2A2730',eyes:'big',eyeColor:'#F2C14E',tail:'long',paws:'same'},
 persian:{name:'White Persian',fur:'#FFFFFF',belly:'#FFFFFF',pattern:'none',pc:'#E6E6EE',eyes:'big',eyeColor:'#8CCB7E',tail:'fluffy',fluffy:true,paws:'pink'},
 cow:{name:'Cow Cat',fur:'#FFFFFF',belly:'#FFFFFF',pattern:'spots',pc:'#3E3A44',eyes:'dot',tail:'long',paws:'same'},
 tortie:{name:'Tortoiseshell',fur:'#5B4B45',belly:'#E8C9A8',pattern:'tortie',pc:'#E8A060',pc2:'#8A5A3C',eyes:'sparkle',eyeColor:'#F2C14E',tail:'curl',paws:'same'},
 blue:{name:'Russian Blue',fur:'#9AA6B8',belly:'#B9C2D0',pattern:'none',pc:'#7D889B',eyes:'big',eyeColor:'#8CCB7E',tail:'long',paws:'same'},
 bobtail:{name:'Bobtail',fur:'#F3D9B8',belly:'#FFF7EA',pattern:'spots',pc:'#C9834E',eyes:'dot',tail:'bob',paws:'white'}
};
const DEFAULT=Object.assign({breed:'orange',mouth:'w',blush:true,hat:'none',hatColor:'#F48FA8',neck:'apron',neckColor:'#9FD3C7',bell:false},BREEDS.orange);

function cat(o,pose,mood){
 o=Object.assign({},DEFAULT,o||{});pose=pose||'stand';
 const fur=o.fur,pc=o.pc||'#00000033',pc2=o.pc2||'#5B4B45';const s=[];const clip=[];
 // tail
 let tail='M46,-22 C74,-20 90,-36 88,-62 C87,-74 92,-82 100,-84',tw=13.5;
 if(o.tail==='curl')tail='M46,-22 C80,-20 96,-50 82,-74 C72,-90 56,-80 64,-66';
 if(o.tail==='fluffy')tw=24;
 if(o.tail==='bob'){s.push(e(54,-26,13,12,o.pattern==='points'?pc:fur,OUT,2.8))}
 else{s.push(p(tail,'none',OUT,tw+6.5));s.push(p(tail,'none',fur,tw));
  if(o.pattern==='tabby'&&o.tail!=='curl')s.push(p('M80,-34 l6,8 M87,-52 l9,2 M88,-70 l9,-2','none',pc,4));
  if(o.pattern==='points')s.push(p(o.tail==='curl'?'M72,-86 C66,-82 62,-74 64,-66':'M88,-66 C87,-74 92,-82 100,-84','none',pc,tw));
  if(o.pattern==='tortie')s.push(p('M84,-50 l4,-12','none',pc,6));}
 // ears
 const inner=o.pattern==='points'?pc:'#F6A8B8';
 [-1,1].forEach(g=>{let ef=fur;if(o.pattern==='calico')ef=g<0?pc:pc2;if(o.pattern==='points')ef=pc;if(o.pattern==='tortie'&&g>0)ef=pc;
  s.push(p(`M${g*52},-112 Q${g*58},-160 ${g*46},-168 Q${g*38},-170 ${g*14},-142 Z`,ef,OUT,2.8));
  s.push(p(`M${g*44},-124 Q${g*48},-152 ${g*42},-156 Q${g*34},-152 ${g*24},-142 Z`,inner));
  if(o.fluffy)s.push(p(`M${g*40},-150 l${g*-4},10 l${g*6},-2`,'none','#FFFFFF',2,'opacity=".8"'));});
 s.push(p(BODY,fur));
 if(o.belly&&o.belly!==fur)clip.push(e(0,-30,38,34,o.belly));
 if(o.pattern==='tabby'){clip.push(p('M-10,-146 v14 M0,-146 v17 M10,-146 v14','none',pc,5));clip.push(p('M-62,-72 q12,2 16,10 M-62,-52 q12,2 15,9 M62,-72 q-12,2 -16,10 M62,-52 q-12,2 -15,9','none',pc,5));}
 if(o.pattern==='calico'){clip.push(p('M-70,-150 L-6,-150 Q-10,-120 -36,-112 Q-58,-104 -70,-80 Z',pc));clip.push(p('M70,-70 Q40,-74 34,-46 Q30,-20 56,-8 L70,-8 Z',pc2));}
 if(o.pattern==='tuxedo'){clip.push(p('M-26,-80 Q0,-120 26,-80 Q22,-66 0,-64 Q-22,-66 -26,-80 Z','#FFFFFF'));clip.push(e(0,-24,36,30,'#FFFFFF'));}
 if(o.pattern==='points')clip.push(e(0,-92,34,24,pc,null,0,'opacity=".55"'));
 if(o.pattern==='spots'){clip.push(e(-40,-126,20,16,pc));clip.push(e(42,-40,18,14,pc));clip.push(e(-30,-24,12,9,pc));}
 if(o.pattern==='tortie'){clip.push(e(-36,-124,22,14,pc));clip.push(e(30,-58,20,14,pc));clip.push(e(-20,-48,14,10,pc2));clip.push(e(40,-132,12,8,pc2));}
 if(o.neck==='apron'){clip.push(p('M-38,-64 L38,-64 L44,0 L-44,0 Z',o.neckColor,OUT,2.4));clip.push(p('M-38,-64 Q0,-82 38,-64','none',OUT,2.4));}
 if(o.neck==='collar'||o.bell){clip.push(p('M-70,-72 Q0,-56 70,-72 L70,-63 Q0,-47 -70,-63 Z',o.neck==='collar'?o.neckColor:'#E8737A',OUT,2));}
 if(o.neck==='scarf')clip.push(p('M-70,-74 Q0,-56 70,-74 L70,-60 Q0,-42 -70,-60 Z',o.neckColor,OUT,2.4));
 s.push(`<g clip-path="url(#cb)">${clip.join('')}</g>`);
 s.push(p(BODY,'none',OUT,2.8));
 if(o.fluffy){[-1,1].forEach(g=>s.push(p(`M${g*60},-88 l${g*9},4 l${-g*6},6 l${g*9},5 l${-g*7},5`,fur,OUT,2.2)));s.push(p('M-14,-62 l7,8 l7,-8 l7,8 l7,-8','none',o.belly||'#FFF',3,'opacity=".9"'));}
 // face
 const eyes=mood==='happy'?'happy':mood==='blink'?'sleepy':o.eyes;
 [-21,21].forEach(x=>{
  if(eyes==='dot'){s.push(e(x,-98,4.6,6,EYE));s.push(e(x+1.6,-100.2,1.6,1.6,'#fff'));}
  else if(eyes==='big'||eyes==='sparkle'){const r=eyes==='big'?7.5:6.2;s.push(e(x,-98,r,r*1.15,o.eyeColor||'#6FA8DC',EYE,1.8));s.push(e(x,-97,r*.5,r*.65,EYE));s.push(e(x+2.2,-101.5,r*.38,r*.38,'#fff'));s.push(e(x-2,-94,r*.18,r*.18,'#fff'));if(eyes==='sparkle')s.push(p(`M${x+5},-108 l0,-5 M${x+2.5},-110.5 l5,0`,'none','#fff',1.6));}
  else if(eyes==='sleepy')s.push(p(`M${x-6},-98 q6,5 12,0`,'none',EYE,3.4));
  else s.push(p(`M${x-6},-95 q6,-9 12,0`,'none',EYE,3.4));});
 if(o.blush)[-35,35].forEach(x=>s.push(e(x,-84,8,4.5,BLUSH,null,0,'opacity=".8"')));
 s.push(p('M-2.5,-91 L2.5,-91 L0,-88 Z','#F08BA0'));
 if(o.mouth==='smile')s.push(p('M-7,-87 q7,7 14,0','none',OUT,2.4));
 else if(o.mouth==='open')s.push(p('M-6,-87 q6,9 12,0 Z','#E8737A',OUT,2));
 else{s.push(p('M-7,-88 q3.5,4.5 7,0 q3.5,4.5 7,0','none',OUT,2.4));if(o.mouth==='tongue')s.push(p('M-3,-85 q3,6 6,0','#F48FA8',OUT,1.6));}
 [-1,1].forEach(g=>s.push(p(`M${g*44},-90 l${g*13},-2 M${g*44},-84 l${g*13},2`,'none',OUT,1.6)));
 // neck front
 if(o.neck==='apron')s.push(heart(0,-38,1,'#F48FA8'));
 if(o.neck==='bowtie'){s.push(p('M0,-66 L-14,-75 L-14,-57 Z M0,-66 L14,-75 L14,-57 Z',o.neckColor,OUT,2.4));s.push(e(0,-66,4.5,4.5,o.neckColor,OUT,2.2));}
 if(o.neck==='ribbon'){s.push(p('M0,-64 Q-24,-80 -22,-58 Q-20,-48 0,-64 Z M0,-64 Q24,-80 22,-58 Q20,-48 0,-64 Z',o.neckColor,OUT,2.2));s.push(p('M-3,-62 L-10,-40 M3,-62 L10,-40','none',o.neckColor,5));s.push(e(0,-64,5,5,o.neckColor,OUT,2));}
 if(o.neck==='scarf')s.push(p('M30,-62 L36,-34 L46,-38 L42,-64 Z',o.neckColor,OUT,2.4));
 if(o.bell){s.push(e(0,-55,7,7,'#FFD36E',OUT,2));s.push(p('M-4,-53 h8','none',OUT,1.6));s.push(e(0,-50,1.6,1.6,OUT));}
 // paws
 const pw=o.paws==='white'?'#FFFFFF':o.paws==='pattern'?pc:fur;
 const paw=(x,y,rx,ry)=>{s.push(e(x,y,rx,ry,pw,OUT,2.6));if(o.paws==='pink'||pose==='hold'||pose==='wave')s.push(e(x,y+1,rx*.35,ry*.35,'#F6A8B8'));};
 if(pose==='hold'){paw(-24,-52,11,9);paw(24,-52,11,9);}
 else if(pose==='wave'){paw(-22,-3,13,8);paw(58,-92,11,11);}
 else{paw(-22,-3,13,8);paw(22,-3,13,8);}
 // hats
 const hc=o.hatColor;
 switch(o.hat){
  case 'bow':s.push(p('M-34,-138 l-14,-10 l0,20 Z M-34,-138 l14,-10 l0,20 Z',hc,OUT,2.4));s.push(e(-34,-138,4.5,4.5,hc,OUT,2));break;
  case 'flower':for(let i=0;i<5;i++){const a=i*1.2566;s.push(e(-40+7*Math.cos(a),-132+7*Math.sin(a),5.5,5.5,hc,OUT,1.5));}s.push(e(-40,-132,3.5,3.5,'#FFD36E'));break;
  case 'beret':s.push(p('M-46,-128 Q-30,-168 18,-164 Q56,-158 48,-130 Q0,-120 -46,-128 Z',hc,OUT,2.6));s.push(p('M4,-165 l2,-8','none',OUT,3));break;
  case 'sprout':s.push(p('M0,-146 Q-2,-160 2,-170','none','#5E9A5D',3));s.push(p('M2,-168 Q-18,-182 -22,-166 Q-8,-160 2,-168 Z','#9ACF95',OUT,2));s.push(p('M2,-168 Q20,-186 26,-170 Q12,-160 2,-168 Z','#9ACF95',OUT,2));break;
  case 'chefhat':s.push(`<rect x="-26" y="-160" width="52" height="18" rx="4" fill="#fff" stroke="${OUT}" stroke-width="2.8"/>`);[[-19,-170,16],[0,-182,20],[19,-170,16]].forEach(c=>s.push(e(c[0],c[1],c[2],c[2],'#fff',OUT,2.8)));s.push(`<rect x="-24" y="-168" width="48" height="12" fill="#fff"/>`);break;
  case 'strawhat':s.push(e(0,-138,64,12,'#F3D98B',OUT,2.8));s.push(p('M-32,-140 Q-30,-176 0,-178 Q30,-176 32,-140 Z','#F3D98B',OUT,2.8));s.push(p('M-31,-148 Q0,-142 31,-148','none',hc,6));break;
  case 'bandana':s.push(p('M-58,-110 Q-56,-148 0,-149 Q56,-148 58,-110 Q0,-126 -58,-110 Z',hc,OUT,2.6));[-30,-10,10,30].forEach(i=>s.push(p(`M${i},-138 q5,-4 9,2`,'none','#fff',2.4,'opacity=".85"')));s.push(e(60,-116,8,6.5,hc,OUT,2.4));s.push(p('M65,-112 l13,9 l-3,-15 Z',hc,OUT,2.4));break;
  case 'santa':s.push(p('M-46,-136 Q-12,-196 38,-190 Q52,-170 44,-136 Z','#E8737A',OUT,2.8));s.push(`<rect x="-52" y="-146" width="104" height="17" rx="8.5" fill="#fff" stroke="${OUT}" stroke-width="2.8"/>`);s.push(e(40,-190,10,10,'#fff',OUT,2.8));break;
  case 'antlers':[-1,1].forEach(g=>{const d=`M${g*22},-138 Q${g*28},-176 ${g*48},-192 M${g*31},-168 Q${g*46},-168 ${g*54},-158 M${g*25},-154 l${-g*12},-18`;s.push(p(d,'none',OUT,10));s.push(p(d,'none','#C48A5C',5));});break;
  case 'crown':s.push(p('M-30,-142 L-34,-176 L-16,-158 L0,-184 L16,-158 L34,-176 L30,-142 Z','#FFD36E',OUT,2.6));[[-17,'#F48FA8'],[0,'#9FD3C7'],[17,'#F48FA8']].forEach(c=>s.push(e(c[0],-151,4.5,4.5,c[1],OUT,1.6)));break;
  case 'headphones':s.push(p('M-50,-104 Q-54,-166 0,-166 Q54,-166 50,-104','none',OUT,7));s.push(p('M-50,-104 Q-54,-166 0,-166 Q54,-166 50,-104','none',hc,3.5));s.push(e(-56,-104,11,15,hc,OUT,2.4));s.push(e(56,-104,11,15,hc,OUT,2.4));break;
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -225 190 240" width="190" height="240"><defs><clipPath id="cb"><path d="${BODY}"/></clipPath></defs>${s.join('')}</svg>`;
}
const cache={};
function catURL(o,pose,mood){const k=JSON.stringify([o,pose,mood]);return cache[k]||(cache[k]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(cat(o,pose,mood)));}
window.CAT={cat,catURL,BREEDS,DEFAULT};
})();
