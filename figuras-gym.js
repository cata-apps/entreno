// Dibujos de los ejercicios de gym y mapa de músculos. Guía para añadir uno: documentos/anadir-ejercicios.md (carpeta del proyecto).
// GYM[id] = {p:[inicio, final], fijo:[...], carga, polea}. Un solo elemento en p si el ejercicio es estático.
// Posición: s hombro, c cadera, h cabeza (opcional), a/b brazos, l/m piernas (b y m van detrás), q curva de la espalda, k piezas que se mueven.
// Extremidad: [x, y, giro, dx, dy] = dónde acaba la mano o el tobillo; el codo o la rodilla se calcula solo. giro 1 o -1 elige hacia qué lado dobla.
//   dx, dy: hacia dónde apunta el pie. También se puede dar punto a punto: [[codo], [mano]] o [[rodilla], [tobillo], [punta]].
// Piezas: ['pad',x1,y1,x2,y2] acolchado, ['palo',x1,y1,x2,y2,...] estructura, ['rodillo',x,y], ['polea',x,y].
// carga: 'barra', 'mancuerna', 'mancuernaV' (vertical), 'agarre'. polea: origen del cable, que va a la mano (o al tobillo con enPie).
// Suelo en y=148. Las figuras de lado miran a la derecha.

const DE_PIE = {s:[98,43],c:[98,85],l:[101,143],m:[93,143]};
const FRENTE = {s:[100,46],c:[100,88],l:[[109,115],[111,143],[118,143]],m:[[91,115],[89,143],[82,143]]};
const espejo = p => p.map(([x,y]) => [200-x,y]);
const dos = (...a) => ({a,b:espejo(a)});
const plano = [['pad',62,109,142,109],['palo',74,112,74,148],['palo',130,112,130,148]];
const tumbada = {s:[128,98],c:[86,99],h:[148,97],l:[60,143,1,-9,0]};
const asiento = [['pad',78,60,81,108],['pad',80,121,108,121],['palo',94,124,94,148]];
const sentada = {s:[92,69],c:[93,110],l:[122,143],m:[116,143]};
const silla = [['pad',68,58,74,104],['pad',74,114,108,114],['palo',88,117,88,148],['palo',74,148,108,148]];
const enSilla = {s:[80,60],c:[86,102],b:[[84,82],[92,100]]};
const bisagra = {s:[121,70],c:[84,88],l:[94,143],m:[87,143]};
export const GYM = {
banca:{fijo:plano,carga:'barra',p:[{...tumbada,a:[126,59]},{...tumbada,a:[118,82,-1]}]},
inclinado:{fijo:[['pad',90,123,145,85],['pad',64,122,88,124],['palo',78,126,78,148],['palo',122,104,122,148]],carga:'mancuerna',p:[{s:[121,88],c:[86,112],l:[58,143,1,-9,0],a:[119,49]},{s:[121,88],c:[86,112],l:[58,143,1,-9,0],a:[106,76,-1]}]},
pressmaq:{fijo:asiento,carga:'agarre',p:[{...sentada,a:[108,78],k:[['palo',132,10,116,50,108,78]]},{...sentada,a:[131,74],k:[['palo',132,10,136,46,131,74]]}]},
aperturas:{fijo:[['polea',180,20],['polea',20,20]],polea:[[180,20],[20,20]],carga:'agarre',p:[{...FRENTE,...dos([118,54],[137,49])},{...FRENTE,...dos([117,58],[104,72])}]},
fondos:{fijo:[['palo',84,80,116,80],['palo',100,80,100,148]],p:[{s:[98,40],c:[94,82],a:[100,80],l:[[100,111],[73,119],[66,125]]},{s:[108,64],c:[90,102],a:[100,80],l:[[98,131],[71,137],[63,141]]}]},
flexiones:{p:[{s:[139,103],c:[98,113],h:[157,95],a:[139,143],l:[[70,123],[42,134],[38,143]]},{s:[141,127],c:[99,128],h:[160,122],a:[139,143],l:[[70,131],[42,136],[38,143]]}]},
remo:{carga:'barra',p:[{...bisagra,a:[120,110]},{...bisagra,a:[105,91]}]},
remomanc:{fijo:[['pad',40,119,140,119],['palo',52,122,52,148],['palo',128,122,128,148]],carga:'mancuerna',p:[{s:[118,80],c:[78,87],a:[112,119],b:[136,113],l:[86,143],m:[[74,113],[46,113],[40,113]]},{s:[118,80],c:[78,87],a:[97,96],b:[136,113],l:[86,143],m:[[74,113],[46,113],[40,113]]}]},
remopolea:{fijo:[['pad',58,123,94,123],['palo',76,126,76,148],['palo',134,108,134,148],['palo',184,60,184,148],['polea',184,90]],polea:[184,90],carga:'agarre',p:[{s:[82,71],c:[76,112],a:[120,84],l:[126,124,-1,3,-9]},{s:[73,70],c:[76,112],a:[92,91],l:[126,124,-1,3,-9]}]},
jalon:{fijo:[['pad',78,123,106,123],['palo',92,126,92,148],['palo',112,-12,134,-12,134,148],['polea',112,-10],['rodillo',112,100]],polea:[112,-10],carga:'agarre',p:[{...sentada,c:[92,112],a:[106,32]},{s:[85,71],c:[92,112],l:[122,143],m:[116,143],a:[106,64]}]},
dominadas:{fijo:[['palo',70,14,134,14]],p:[{s:[98,54],c:[96,96],a:[102,14],l:[[104,125],[77,133],[70,139]]},{s:[91,34],c:[91,76],h:[92,13],a:[106,14],l:[[99,105],[72,113],[65,119]]}]},
facepull:{fijo:[['palo',184,20,184,148],['polea',184,38]],polea:[184,38],carga:'agarre',p:[{...DE_PIE,a:[137,42]},{...DE_PIE,a:[[84,34],[104,31]],b:[[84,34],[104,31]]}]},
militar:{carga:'barra',p:[{...DE_PIE,a:[[107,61],[112,42]]},{...DE_PIE,a:[101,3]}]},
hombromanc:{fijo:asiento,carga:'mancuerna',p:[{...sentada,a:[[104,85],[106,65]]},{...sentada,a:[96,29]}]},
laterales:{carga:'mancuerna',p:[{...FRENTE,...dos([113,64],[122,81])},{...FRENTE,...dos([119,49],[138,46])}]},
pajaros:{carga:'mancuerna',p:[{s:[100,66],c:[100,86],h:[100,80],l:FRENTE.l,m:FRENTE.m,...dos([116,82],[117,102])},{s:[100,66],c:[100,86],h:[100,80],l:FRENTE.l,m:FRENTE.m,...dos([119,62],[138,56])}]},
curl:{carga:'barra',p:[{...DE_PIE,a:[107,81]},{...DE_PIE,a:[[102,63],[118,51]]}]},
martillo:{carga:'mancuernaV',p:[{...DE_PIE,a:[105,82]},{...DE_PIE,a:[[102,63],[118,51]]}]},
triceps:{fijo:[['palo',122,-12,150,-12,150,148],['polea',122,-10]],polea:[122,-10],carga:'agarre',p:[{...DE_PIE,a:[[102,63],[119,53]]},{...DE_PIE,a:[[102,63],[110,81]]}]},
frances:{fijo:asiento.slice(1),carga:'mancuernaV',p:[{...sentada,a:[98,30]},{...sentada,a:[[103,52],[78,52]]}]},
sentadilla:{carga:'barra',p:[{...DE_PIE,a:[[107,61],[94,46]],w:[87,43]},{s:[99,77],c:[73,110],l:[96,143],m:[90,143],a:[[110,94],[95,81]],w:[88,75]}]},
frontal:{carga:'mancuernaV',p:[{...DE_PIE,a:[[102,63],[117,50]]},{s:[94,72],c:[76,110],l:[98,143],m:[92,143],a:[[102,91],[116,78]]}]},
prensa:{fijo:[['pad',62,127,28,84],['pad',64,131,88,131],['palo',74,134,74,148],['palo',88,148,160,66],['palo',52,148,100,148]],p:[{s:[44,85],c:[70,118],a:[74,110],l:[113,80,-1,-6,-7],k:[['pad',104,64,130,94]]},{s:[44,85],c:[70,118],a:[74,110],l:[93,95,-1,-6,-7],k:[['pad',84,79,110,109]]}]},
bulgara:{fijo:[['pad',36,120,68,120],['palo',52,123,52,148]],carga:'mancuerna',p:[{s:[100,46],c:[97,88],l:[108,143],m:[56,113,-1,-9,1],a:[102,86]},{s:[100,68],c:[91,109],l:[108,143],m:[56,113,-1,-9,1],a:[102,108]}]},
zancadas:{carga:'mancuerna',p:[{...DE_PIE,a:[101,83]},{s:[97,61],c:[95,103],l:[122,143],m:[[84,131],[57,137],[53,144]],a:[99,101]}]},
extension:{fijo:silla,p:[{...enSilla,l:[[116,104],[112,132],[121,133]],k:[['palo',108,114,120,126],['rodillo',122,124]]},{...enSilla,l:[[116,103],[144,98],[143,89]],k:[['palo',108,114,138,88],['rodillo',138,87]]}]},
muerto:{carga:'barra',p:[{s:[112,92],c:[76,111],l:[96,143],m:[90,143],a:[108,131]},{...DE_PIE,a:[105,82]}]},
rumano:{carga:'barra',p:[{...DE_PIE,a:[105,82]},{s:[114,70],c:[76,88],l:[96,143],m:[90,143],a:[107,109]}]},
femoral:{fijo:silla,p:[{...enSilla,l:[[116,103],[144,107],[146,98]],k:[['palo',108,116,136,120],['rodillo',138,118]]},{...enSilla,l:[[116,104],[104,130],[113,133]],k:[['palo',106,116,96,122],['rodillo',94,128]]}]},
hipthrust:{fijo:[['pad',30,111,60,111],['palo',45,114,45,148]],carga:'barra',p:[{s:[62,100],c:[94,126],h:[45,91],l:[128,143],a:[88,109],w:[92,108]},{s:[62,99],c:[104,99],h:[42,97],l:[128,143],a:[100,86],w:[104,83]}]},
patada:{fijo:[['palo',150,20,150,148],['palo',150,66,136,66],['polea',150,142]],polea:[150,142],enPie:1,p:[{s:[107,46],c:[96,86],a:[136,66],l:[102,141],m:[94,143]},{s:[107,46],c:[96,86],a:[136,66],l:[56,123],m:[94,143]}]},
abductores:{fijo:[['pad',80,56,120,56],['pad',76,118,124,118],['palo',100,121,100,148]],p:[{s:[100,66],c:[100,106],...dos([112,83],[116,101]),l:[[109,114],[109,140],[111,146]],m:[[91,114],[91,140],[89,146]],k:[['rodillo',121,112],['rodillo',79,112]]},{s:[100,66],c:[100,106],...dos([112,83],[116,101]),l:[[127,111],[134,137],[138,143]],m:[[73,111],[66,137],[62,143]],k:[['rodillo',139,107],['rodillo',61,107]]}]},
gemelo:{fijo:[['palo',134,-6,134,148],['pad',105,143,122,143]],p:[{s:[96,43],c:[96,85],a:[[110,57],[112,38]],l:[[98,115],[96,143],[107,137]],k:[['palo',134,34,104,34],['pad',94,32,106,32]]},{s:[98,28],c:[98,70],a:[[112,42],[114,23]],l:[[100,100],[99,128],[107,137]],k:[['palo',134,19,106,19],['pad',96,17,108,17]]}]},
plancha:{p:[{s:[136,122],c:[95,121],h:[155,116],a:[[136,142],[157,143]],l:[[66,129],[39,136],[36,143]]}]},
crunch:{fijo:[['palo',146,-12,168,-12,168,148],['polea',146,-10]],polea:[146,-10],carga:'agarre',p:[{s:[97,72],c:[84,111],h:[103,53],a:[[112,58],[116,44]],l:[[98,138],[70,143],[62,143]]},{s:[116,97],c:[84,111],h:[126,114],q:[96,82],a:[[133,87],[139,103]],l:[[98,138],[70,143],[62,143]]}]},
piernas:{fijo:[['palo',70,-4,134,-4]],p:[{s:[98,36],c:[97,78],a:[102,-4],l:[[98,108],[96,136],[103,141]]},{s:[96,36],c:[99,76],q:[88,58],a:[102,-4],l:[[128,68],[155,60],[159,52]]}]},
contrarios:{p:[{s:[128,106],c:[84,108],h:[148,111],a:[[128,125],[128,143]],l:[[84,138],[56,143],[49,143]]},{s:[128,106],c:[84,108],h:[148,114],a:[[147,100],[167,95]],b:[[128,125],[128,143]],l:[[54,107],[26,105],[19,107]],m:[[84,138],[56,143],[49,143]]}]},
alternos:{p:[{s:[133,140],c:[92,140],h:[153,137],a:[133,100],l:[[92,110],[64,111],[57,105]]},{s:[133,140],c:[92,140],h:[153,137],a:[[150,122],[169,115]],b:[[133,120],[133,100]],l:[[63,131],[35,133],[30,126]],m:[[92,110],[64,111],[57,105]]}]},
planchalat:{p:[{s:[134,106],c:[98,122],h:[150,93],a:[[135,142],[155,143]],b:[[134,86],[135,66]],l:[[70,132],[43,141],[40,134]]}]},
paseo:{carga:'mancuerna',p:[{...DE_PIE,a:[101,83],b:[86,80],l:[114,143],m:[80,141]},{...DE_PIE,a:[101,83],b:[86,80],l:[82,141],m:[114,143]}]},
cajon:{fijo:[['pad',104,124,140,124],['palo',106,127,106,148],['palo',138,127,138,148]],carga:'mancuerna',p:[{s:[88,44],c:[82,86],l:[114,115],m:[78,143],a:[90,84]},{s:[117,16],c:[116,58],l:[118,115],m:[110,115],a:[120,56]}]},
pallof:{arriba:1,fijo:[['polea',20,60]],polea:[20,60],carga:'agarre',p:[{s:[84,100],c:[116,100],h:[100,98],a:[[82,82],[99,74]],b:[[118,82],[101,74]]},{s:[84,100],c:[116,100],h:[100,98],a:[[91,80],[99,60]],b:[[109,80],[101,60]]}]},
};

// ---------- Dibujo ----------
const largo = {a:[20,20],l:[30,28]};
const r1 = n => Math.round(n*10)/10;
function extremidad(root, t, tipo) {
  if (!t) return null;
  if (Array.isArray(t[0])) return [root, ...t];
  const [L1,L2] = largo[tipo], [x,y,g = tipo==='a' ? 1 : -1, px = 9, py = 0] = t;
  let dx = x-root[0], dy = y-root[1]; const D = Math.hypot(dx,dy)||1, d = Math.min(D,L1+L2-.01); dx/=D; dy/=D;
  const u = (d*d+L1*L1-L2*L2)/(2*d), w = Math.sqrt(Math.max(0,L1*L1-u*u))*g;
  const fin = [root[0]+dx*d, root[1]+dy*d], pts = [root,[root[0]+dx*u-dy*w, root[1]+dy*u+dx*w],fin];
  return tipo==='l' ? [...pts,[fin[0]+px,fin[1]+py]] : pts;
}
const linea = p => 'M'+p.map(([x,y]) => `${r1(x)} ${r1(y)}`).join('L');
const pares = n => n.reduce((a,v,i) => (i%2 ? a.at(-1).push(v) : a.push([v]), a),[]);
const pieza = ([t,...n]) => t==='rodillo' ? `<circle class="pad1" cx="${n[0]}" cy="${n[1]}" r="6"/>` : t==='polea' ? `<circle class="roldana" cx="${n[0]}" cy="${n[1]}" r="5"/>` : `<path class="${t}" d="${linea(pares(n))}"/>`;
const CARGA = {
  barra:(x,y) => `<circle class="disco" cx="${x}" cy="${y}" r="14"/><circle class="eje" cx="${x}" cy="${y}" r="3.5"/>`,
  mancuerna:(x,y) => `<path class="peso" d="M${x-7} ${y-5}V${y+5}M${x+7} ${y-5}V${y+5}"/><path class="mango" d="M${x-7} ${y}H${x+7}"/>`,
  mancuernaV:(x,y) => `<path class="peso" d="M${x-5} ${y-7}H${x+5}M${x-5} ${y+7}H${x+5}"/><path class="mango" d="M${x} ${y-7}V${y+7}"/>`,
  agarre:(x,y) => `<circle class="eje" cx="${x}" cy="${y}" r="4.5"/>`,
};
function cuadro(g, p, n) {
  const {s,c} = p, dx = s[0]-c[0], dy = s[1]-c[1], D = Math.hypot(dx,dy), h = p.h || [s[0]+dx/D*20, s[1]+dy/D*20];
  const a = extremidad(s,p.a,'a'), b = extremidad(g.arriba ? c : s,p.b,'a'), l = extremidad(c,p.l,'l'), m = extremidad(c,p.m,'l');
  const via = (pts,cls) => pts ? `<path class="${cls}" d="${linea(pts)}"/>` : '';
  const simetrica = p.b && p.b.length===2 && !g.arriba && s[0]===100, manos = simetrica ? [a,b] : [a];
  const fin = q => q[q.length>3 ? 2 : q.length-1].map(r1);
  const cables = g.polea ? (Array.isArray(g.polea[0]) ? g.polea.map((o,i) => [o,fin([a,b][i])]) : [[g.polea, fin(g.enPie ? l : a)]]) : [];
  const espalda = p.q ? `M${s.join(' ')}Q${p.q.join(' ')} ${c.join(' ')}` : linea([s,c]);
  const cabeza = `<circle class="head" cx="${r1(h[0])}" cy="${r1(h[1])}" r="9.5"/>`;
  return `<svg class="fig gymfig" viewBox="10 -18 180 174" aria-hidden="true">${g.arriba ? '' : '<path class="floor" d="M16 151H184"/>'}
  ${[...(g.fijo||[]),...(p.k||[])].map(pieza).join('')}${cables.map(k => via(k,'cable')).join('')}
  ${via(b, simetrica||g.arriba ? 'arm' : 'back')}${via(m, simetrica ? 'leg' : 'back')}${via(l,'leg')}<path class="torso" d="${espalda}"/>${g.arriba ? cabeza : ''}${via(a,'halo')}${simetrica ? via(b,'halo')+via(b,'arm') : ''}${via(a,'arm')}
  ${g.arriba ? '' : cabeza}${g.carga ? (p.w ? [p.w] : manos.map(fin)).map(([x,y]) => CARGA[g.carga](x,y)).join('') : ''}${n ? `<text x="14" y="0">${n}</text>` : ''}</svg>`;
}
export const demo = (id, nombre) => { const g = GYM[id], uno = g.p.length===1;
  return `<div class="demo${uno ? ' uno' : ''}" role="img" aria-label="${nombre}: ${uno ? 'postura' : 'posición inicial y final'}">${g.p.map((p,i) => cuadro(g,p,uno ? '' : i+1)).join('')}</div>${g.arriba ? '<p class="soft small">Visto desde arriba, con la polea a un lado.</p>' : ''}`; };
export const mini = id => cuadro(GYM[id], GYM[id].p.at(-1));

// ---------- Músculos ----------
// [nombre, cara del cuerpo (f delante, d detrás), dibujo de la mitad derecha]
const oval = (x,y,rx,ry,g=0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${g ? ` transform="rotate(${g} ${x} ${y})"` : ''}/>`;
const forma = d => `<path d="${d}"/>`;
export const MUSCULOS = {
  pecho:['Pecho','f',forma('M1 40Q12 35 21 41Q22 54 12 57Q4 58 1 54Z')],
  hombro:['Hombro','f',oval(26,42,5.5,8)],
  hombrop:['Parte trasera del hombro','d',oval(26,42,5.5,8)],
  trapecio:['Trapecio y centro de la espalda','d',forma('M0 25L7 28L19 34L8 46L0 66Z')],
  dorsal:['Dorsal (costados de la espalda)','d',forma('M8 50L21 46Q21 66 9 83L2 78L1 69Z')],
  lumbar:['Espalda baja','d',forma('M1 80L7 85L7 97L1 97Z')],
  biceps:['Bíceps','f',oval(30,60,4.3,9,-10)],
  triceps:['Tríceps','d',oval(30,59,4.3,10,-10)],
  antebrazo:['Antebrazo','f',oval(35,84,3.8,11,-8)],
  abdomen:['Abdomen','f',forma('M1 60H9Q10 80 8 98L1 102Z')],
  oblicuos:['Oblicuos (costados del abdomen)','f',forma('M11 60L18 58L16 80L18 96L10 98Z')],
  gluteo:['Glúteo','d',oval(9.5,107,9,9)],
  gluteomed:['Glúteo medio (lado de la cadera)','d',oval(14.5,93,5,5,-20)],
  cuadriceps:['Cuádriceps (delante del muslo)','f',oval(12.5,127,6.8,19)],
  aductores:['Aductores (cara interna del muslo)','f',forma('M1 107L5.5 111Q6 126 4.5 138Q2 126 1 107Z')],
  isquios:['Isquios (detrás del muslo)','d',oval(11.5,134,7.2,16)],
  gemelo:['Gemelos','d',oval(12,166,5.4,12)],
};
const CUERPO = '<circle cx="0" cy="12" r="10"/><path d="M-5 18H5V28H-5Z"/><path d="M0 25L8 27L25 34L22 60L17 80L20 100L18 112L0 112L-18 112L-20 100L-17 80L-22 60L-25 34L-8 27Z"/><path class="miembro" d="M26 41L31 66L37 97M-26 41L-31 66L-37 97"/><path class="muslo" d="M11 108L12 144M-11 108L-12 144"/><path class="miembro" d="M12 144V188M-12 144V188"/>';
const frase = l => l.map((t,i) => i ? t[0].toLowerCase()+t.slice(1) : t).join(', ');
export function mapa({prin,sec}) {
  const cara = (f,x,t) => `<g transform="translate(${x} 0)"><g class="cuerpo">${CUERPO}</g>${Object.entries(MUSCULOS).filter(([,m]) => m[1]===f).map(([k,m]) => { const c = prin.includes(k) ? 'm1' : sec.includes(k) ? 'm2' : 'm0'; return `<g class="${c}">${m[2]}<g transform="scale(-1 1)">${m[2]}</g></g>`; }).join('')}<text y="208" text-anchor="middle">${t}</text></g>`;
  const nom = l => frase(l.map(k => MUSCULOS[k][0]));
  return `<div class="musc"><svg viewBox="-46 0 192 212" aria-hidden="true">${cara('f',0,'Delante')}${cara('d',100,'Detrás')}</svg><div><p><span class="pto m1"></span><b>Debes notarlo en</b><br>${nom(prin)}</p>${sec.length ? `<p class="soft"><span class="pto m2"></span><b>También ayudan</b><br>${nom(sec)}</p>` : ''}</div></div>`;
}
export const corto = prin => frase(prin.map(k => MUSCULOS[k][0].replace(/ \(.*/,'')));
