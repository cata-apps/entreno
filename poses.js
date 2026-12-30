// n nombre, s sánscrito en su forma corta (opcional), r cómo debe leerlo una voz en español (sin r no se dice), c indicación.
// Figuras: h cabeza, t torso (hombro, [curva], cadera), a/b brazos, l/m piernas. b y m van detrás.
// Suelo en y=148. top:true = vista desde arriba.
const LEG = { l: [[101,116],[101,143],[110,143]], m: [[98,116],[97,143],[106,143]] };
const WAR = { l: [[125,113],[125,143],[134,143]], m: [[70,125],[42,141],[50,143]] };
const COW = { a: [[128,124],[128,143]], l: [[84,140],[54,143],[48,143]] };
// Los movimientos de pilates no llevan sánscrito (sin s ni r).
export const POSES = {
  respira: { n:'Respiración tumbada', c:'Lleva el aire a las costillas y suelta despacio.', f:{h:[153,137],t:[[133,141],[92,141]],a:[[119,126],[105,133]],l:[[70,116],[62,143],[53,143]]} },
  bascula: { n:'Bascular la pelvis', c:'Al exhalar, acerca la espalda al suelo. Al inhalar, vuelve.', f:{h:[153,137],t:[[133,141],[112,144],[93,136]],a:[[119,126],[105,133]],l:[[70,113],[62,143],[53,143]]} },
  puentep: { n:'Puente vértebra a vértebra', c:'Sube despegando la espalda poco a poco y baja igual de lento.', f:{h:[150,137],t:[[132,140],[96,113]],a:[[112,143],[92,143]],l:[[67,111],[69,143],[60,143]]} },
  toques: { n:'Toques de pies', c:'Rodillas arriba. Baja un pie, roza el suelo y cambia.', f:{h:[153,137],t:[[133,141],[92,141]],a:[[119,143],[100,144]],l:[[92,111],[63,112],[56,106]],m:[[70,117],[55,141],[46,143]]} },
  almeja: { n:'Apertura de rodilla', c:'De lado, pies juntos. Abre la rodilla sin girar la cadera.', f:{h:[152,130],t:[[132,134],[92,137]],a:[[121,119],[112,139]],l:[[71,115],[47,137],[39,139]],m:[[66,142],[46,143],[38,143]]} },
  piernalado: { n:'Elevación de pierna', c:'De lado, sube la pierna larga y baja sin soltarla.', f:{h:[152,130],t:[[132,134],[92,138]],a:[[121,119],[112,139]],l:[[64,125],[37,112],[31,105]],m:[[62,142],[33,143],[25,143]]} },
  contrarios: { n:'Brazo y pierna contrarios', c:'Alarga un brazo y la pierna contraria. La espalda no se mueve.', f:{h:[148,114],t:[[128,106],[84,108]],a:[[147,100],[167,95]],b:[[128,125],[128,143]],l:[[54,107],[25,105],[18,107]],m:[[84,140],[54,143],[48,143]]} },
  planchar: { n:'Plancha lateral con rodillas', c:'Codo bajo el hombro, cadera alta.', f:{h:[150,93],t:[[134,106],[98,122]],a:[[135,142],[155,143]],b:[[134,86],[135,66]],l:[[72,140],[44,143]]} },
  isquios: { n:'Isquios tumbada', c:'Pasa una cinta por el pie y sube la pierna. La espalda sigue apoyada.', f:{h:[153,137],t:[[133,141],[92,141]],a:[[117,125],[101,111]],l:[[90,111],[88,82],[96,78]],m:[[70,116],[62,143],[53,143]]} },
  montana: { n:'Montaña', s:'Tadasana', r:'tadásana', c:'Reparte el peso en los dos pies y alarga la coronilla.', f:{h:[100,24],t:[[100,44],[100,86]],a:[[105,64],[107,83]],b:[[95,64],[93,83]],...LEG} },
  brazos: { n:'Brazos arriba', s:'Hastasana', r:'jastásana', c:'Inhala y crece sin cerrar las costillas hacia arriba.', f:{h:[100,25],t:[[100,46],[100,86]],a:[[112,29],[113,9]],b:[[88,29],[87,9]],...LEG} },
  pinza: { n:'Pinza de pie', s:'Uttanasana', r:'utanásana', c:'Flexiona un poco las rodillas y suelta el cuello.', f:{h:[116,135],t:[[118,117],[114,92],[98,84]],a:[[127,130],[126,143]],...LEG} },
  media: { n:'Media pinza', s:'Ardha Uttanasana', r:'arda utanásana', c:'Espalda larga, mirada al suelo, manos en las espinillas.', f:{h:[151,70],t:[[133,76],[94,84]],a:[[128,95],[112,108]],...LEG} },
  plancha: { n:'Plancha', s:'Phalakasana', r:'palakásana', c:'Empuja el suelo y activa el abdomen.', f:{h:[157,92],t:[[139,100],[98,112]],a:[[139,122],[139,143]],l:[[70,123],[42,134],[38,143]]} },
  chaturanga: { n:'Chaturanga', s:'Chaturanga', c:'Codos pegados al cuerpo. Apoya las rodillas si lo necesitas.', f:{h:[158,122],t:[[139,125],[98,127]],a:[[121,119],[124,143]],l:[[68,131],[39,135],[36,143]]} },
  arriba: { n:'Perro boca arriba', s:'Urdhva Mukha', r:'úrdva muka', c:'Hombros lejos de las orejas, muslos activos.', f:{h:[128,82],t:[[122,102],[118,128],[90,134]],a:[[126,123],[126,143]],l:[[60,138],[31,142],[22,143]]} },
  abajo: { n:'Perro boca abajo', s:'Adho Mukha', r:'ado muka', c:'Lleva la cadera atrás y arriba. Dobla las rodillas si tira.', f:{h:[125,130],t:[[131,113],[100,84]],a:[[144,128],[158,143]],l:[[85,113],[69,141],[78,143]]} },
  guerrero1: { n:'Guerrero I', s:'Virabhadrasana', r:'virabadrásana', c:'Rodilla sobre el tobillo, talón de atrás firme.', f:{h:[97,48],t:[[96,69],[95,110]],a:[[109,52],[110,32]],b:[[84,52],[83,32]],...WAR} },
  guerrero2: { n:'Guerrero II', s:'Virabhadrasana', r:'virabadrásana', c:'Brazos en línea, mirada sobre la mano delantera.', f:{h:[96,48],t:[[96,69],[95,110]],a:[[116,69],[137,69]],b:[[76,69],[55,69]],...WAR} },
  guerrero3: { n:'Guerrero III', s:'Virabhadrasana', r:'virabadrásana', c:'Cadera nivelada, cuerpo largo de talón a coronilla.', f:{h:[152,73],t:[[133,79],[92,84]],a:[[152,91],[171,91]],l:[[93,114],[93,143],[102,143]],m:[[61,82],[31,80],[24,82]]} },
  lateral: { n:'Ángulo lateral', s:'Parsvakonasana', r:'parshvakonásana', c:'Antebrazo ligero sobre el muslo, costado largo.', f:{h:[132,64],t:[[122,81],[95,110]],a:[[125,103],[140,107]],b:[[143,79],[162,70]],...WAR} },
  triangulo: { n:'Triángulo', s:'Trikonasana', r:'trikonásana', c:'Alarga los dos costados antes de bajar la mano.', f:{h:[153,88],t:[[134,91],[95,86]],a:[[133,111],[131,130]],b:[[135,71],[135,51]],l:[[111,114],[127,143],[136,143]],m:[[79,114],[63,143],[71,143]]} },
  arbol: { n:'Árbol', s:'Vrksasana', r:'vrikshásana', c:'Pie en el muslo o la pantorrilla, nunca en la rodilla.', f:{h:[100,27],t:[[100,47],[100,86]],a:[[117,32],[102,11]],b:[[83,32],[98,11]],l:[[100,116],[99,143],[108,143]],m:[[127,98],[105,114]]} },
  silla: { n:'Silla', s:'Utkatasana', r:'utkatásana', c:'Peso en los talones, pecho abierto.', f:{h:[104,51],t:[[99,71],[82,108]],a:[[118,63],[134,51]],l:[[111,116],[101,143],[110,143]]} },
  zancada: { n:'Zancada baja', s:'Anjaneyasana', r:'anyaneyásana', c:'Cadera hacia delante y abajo, glúteo de atrás activo.', f:{h:[89,50],t:[[91,70],[92,112]],a:[[103,54],[104,34]],b:[[78,54],[77,34]],l:[[121,114],[121,143],[130,143]],m:[[72,139],[42,142],[35,143]]} },
  lagarto: { n:'Lagarto', s:'Utthan Pristhasana', r:'utan pristásana', c:'Manos por dentro del pie. Baja la rodilla de atrás si quieres.', f:{h:[141,92],t:[[123,101],[88,120]],a:[[133,121],[136,143]],l:[[115,109],[116,143],[125,143]],m:[[62,131],[33,140],[29,143]]} },
  paloma: { n:'Paloma', s:'Rajakapotasana', r:'rayakapotásana', c:'Cadera centrada. Pon un cojín debajo si no llega al suelo.', f:{h:[99,71],t:[[96,91],[92,132]],a:[[109,112],[116,141]],l:[[122,140],[100,143]],m:[[62,139],[33,143],[25,143]]} },
  palomad: { n:'Paloma tumbada', s:'Rajakapotasana', r:'rayakapotásana', c:'Suelta el peso hacia delante y respira en el glúteo.', f:{h:[147,130],t:[[130,122],[112,114],[90,130]],a:[[150,142],[169,143]],l:[[120,140],[98,143]],m:[[60,139],[31,143],[24,143]]} },
  nino: { n:'Niño', s:'Balasana', r:'balásana', c:'Cadera a los talones, frente al suelo.', f:{h:[128,134],t:[[111,126],[90,104],[72,125]],a:[[132,143],[154,143]],l:[[100,140],[70,143],[62,143]]} },
  gato: { n:'Gato', s:'Marjaryasana', r:'maryariásana', c:'Exhala, redondea la espalda y mira el ombligo.', f:{h:[143,120],t:[[128,106],[106,76],[84,110]],...COW} },
  vaca: { n:'Vaca', s:'Bitilasana', r:'bitilásana', c:'Inhala, abre el pecho y alarga el cuello.', f:{h:[144,90],t:[[128,104],[106,126],[84,108]],...COW} },
  esfinge: { n:'Esfinge', s:'Bhujangasana', r:'buyangásana', c:'Antebrazos en el suelo, zona lumbar larga.', f:{h:[125,94],t:[[118,113],[112,136],[84,139]],a:[[118,141],[139,143]],l:[[54,141],[25,143],[18,143]]} },
  langosta: { n:'Langosta', s:'Salabhasana', r:'shalabásana', c:'Eleva pecho y piernas a la vez, nuca larga.', f:{h:[142,112],t:[[124,122],[112,140],[88,140]],a:[[104,118],[85,120]],l:[[59,133],[31,124]]} },
  puente: { n:'Puente', s:'Setu Bandha', r:'setu banda', c:'Empuja con los pies y eleva la cadera.', f:{h:[150,137],t:[[132,140],[96,113]],a:[[112,143],[92,143]],l:[[67,111],[69,143],[60,143]]} },
  sentada: { n:'Pinza sentada', s:'Paschimottanasana', r:'pashimotanásana', c:'Inclínate desde la cadera. Rodillas flexibles.', f:{h:[122,117],t:[[105,115],[88,106],[70,137]],a:[[119,129],[134,133]],l:[[101,140],[131,142],[134,132]]} },
  torsion: { n:'Torsión sentada', s:'Matsyendrasana', r:'matsiendrásana', c:'Crece al inhalar, gira al exhalar.', f:{h:[90,73],t:[[90,94],[90,136]],a:[[108,102],[113,86]],b:[[76,113],[66,141]],l:[[110,112],[116,142],[125,143]],m:[[118,141],[94,143]]} },
  mariposa: { n:'Mariposa', s:'Baddha Konasana', r:'bada konásana', c:'Junta las plantas y deja caer las rodillas.', f:{h:[100,69],t:[[100,90],[100,132]],a:[[116,111],[106,136]],b:[[84,111],[94,136]],l:[[131,137],[104,143]],m:[[69,137],[96,143]]} },
  supina: { n:'Torsión tumbada', s:'Supta Matsyendrasana', r:'supta matsiendrásana', c:'Los dos hombros al suelo, rodillas a un lado.', top:1, f:{h:[153,80],t:[[132,80],[90,80]],a:[[132,59],[132,40]],b:[[132,101],[132,120]],l:[[84,110],[55,105]],m:[[76,107],[50,115]]} },
  feliz: { n:'Bebé feliz', s:'Ananda Balasana', r:'ananda balásana', c:'Rodillas hacia las axilas, espalda baja apoyada.', f:{h:[153,136],t:[[134,140],[94,136]],a:[[126,118],[111,84]],l:[[116,109],[112,79],[103,77]]} },
  cuatro: { n:'Figura cuatro', s:'Supta Kapotasana', r:'supta kapotásana', c:'Tobillo sobre la rodilla contraria y acerca las piernas.', f:{h:[153,136],t:[[134,140],[94,138]],a:[[124,121],[107,114]],l:[[103,108],[73,104]],m:[[114,124],[96,104]]} },
  pecho: { n:'Rodillas al pecho', s:'Apanasana', r:'apanásana', c:'Abraza las piernas y relaja la mandíbula.', f:{h:[154,136],t:[[135,140],[96,137]],a:[[126,122],[106,108]],l:[[117,113],[89,107],[82,104]]} },
  barco: { n:'Barco', s:'Navasana', r:'navásana', c:'Pecho alto. Dobla las rodillas si se curva la espalda.', f:{h:[54,89],t:[[63,107],[92,138]],a:[[84,110],[104,113]],l:[[115,118],[138,98],[145,92]]} },
  planchal: { n:'Plancha lateral', s:'Vasisthasana', r:'vasishtásana', c:'Cadera alta, mano bajo el hombro.', f:{h:[153,92],t:[[137,104],[100,118]],a:[[139,124],[140,143]],b:[[138,83],[139,62]],l:[[72,128],[44,139],[42,143]]} },
  camello: { n:'Camello', s:'Ustrasana', r:'ushtrásana', c:'Cadera hacia delante. Manos en la lumbar si molesta.', f:{h:[70,64],t:[[86,75],[106,86],[104,111]],a:[[79,96],[74,117]],l:[[104,141],[74,143],[67,143]]} },
  malasana: { n:'Guirnalda', s:'Malasana', r:'malásana', c:'Codos contra las rodillas, pecho arriba.', f:{h:[101,64],t:[[98,85],[90,126]],a:[[112,102],[118,86]],l:[[115,109],[104,141],[115,143]]} },
  abiertas: { n:'Pinza de piernas abiertas', s:'Prasarita', r:'prasárita', c:'Pies paralelos, peso hacia delante.', f:{h:[100,137],t:[[100,117],[100,84]],a:[[116,129],[116,143]],b:[[84,129],[84,143]],l:[[120,114],[139,143],[147,143]],m:[[80,114],[61,143],[53,143]]} },
  split: { n:'Medio split', s:'Hanumanasana', r:'janumanásana', c:'Cadera sobre la rodilla, espalda larga.', f:{h:[135,87],t:[[117,91],[84,111]],a:[[119,112],[120,143]],l:[[110,126],[136,140],[141,131]],m:[[84,140],[54,143],[47,143]]} },
  cuadriceps: { n:'Cuádriceps de pie', c:'Rodillas juntas, empuja la cadera hacia delante.', f:{h:[100,24],t:[[100,44],[100,86]],a:[[118,54],[136,46]],b:[[88,64],[75,88]],l:LEG.l,m:[[96,117],[74,96],[72,88]]} },
  aguja: { n:'Hilo en la aguja', s:'Parsva Balasana', r:'parshva balásana', c:'Pasa el brazo por debajo y apoya el hombro.', f:{h:[141,136],t:[[123,133],[108,108],[84,110]],a:[[103,143],[86,143]],b:[[146,124],[166,141]],l:COW.l} },
  cachorro: { n:'Cachorro', s:'Uttana Shishosana', r:'utana shishósana', c:'Cadera sobre las rodillas, pecho hacia el suelo.', f:{h:[136,136],t:[[119,130],[108,116],[84,109]],a:[[142,141],[164,143]],l:COW.l} },
  triceps: { n:'Tríceps y hombro', c:'Un codo arriba y otro abajo. Usa una toalla si no llegan.', f:{h:[100,69],t:[[100,90],[100,132]],a:[[121,70],[110,92]],b:[[80,107],[93,104]],l:[[130,139],[90,143]],m:[[70,139],[110,143]]} },
  facil: { n:'Postura fácil', s:'Sukhasana', r:'sukásana', c:'Espalda larga. Inhala y exhala por la nariz.', f:{h:[100,69],t:[[100,90],[100,132]],a:[[114,111],[125,133]],b:[[86,111],[75,133]],l:[[130,139],[90,143]],m:[[70,139],[110,143]]} },
  costado: { n:'Costado sentado', s:'Parsva Sukhasana', r:'parshva sukásana', c:'Los dos isquiones en el suelo, abre el costado.', f:{h:[122,75],t:[[114,93],[104,110],[100,132]],a:[[130,113],[142,142]],b:[[125,56],[147,54]],l:[[130,139],[90,143]],m:[[70,139],[110,143]]} },
  apertura: { n:'Apertura de pecho', c:'Aleja las manos de la espalda sin arquear la lumbar.', f:{h:[101,24],t:[[99,44],[99,86]],a:[[83,60],[73,78]],...LEG} },
  savasana: { n:'Relajación final', s:'Savasana', r:'shavásana', c:'Suelta el peso del cuerpo. No tienes que hacer nada.', top:1, f:{h:[153,80],t:[[132,80],[90,80]],a:[[114,99],[95,108]],b:[[114,61],[95,52]],l:[[60,89],[31,96]],m:[[60,71],[31,64]]} },
};
const path = p => 'M' + p.map(x => x.join(' ')).join('L');
const curve = p => p.length === 3 ? `M${p[0].join(' ')}Q${p[1].join(' ')} ${p[2].join(' ')}` : path(p);
export function figure(id, flip = false) {
  const { f, top, n } = POSES[id], sh = f.t[0], hip = f.t[f.t.length - 1];
  const limb = (pts, root, cls) => pts ? `<path class="${cls}" d="${path([root, ...pts])}"/>` : '';
  return `<svg class="fig" viewBox="10 0 180 156" role="img" aria-label="${n}"><g${flip ? ' transform="matrix(-1 0 0 1 200 0)"' : ''}>
  ${top ? '<rect class="mat" x="14" y="30" width="166" height="100" rx="6"/>' : '<path class="floor" d="M16 151H184"/>'}
  ${limb(f.b, sh, 'back')}${limb(f.m, hip, 'back')}${limb(f.l, hip, 'leg')}<path class="torso" d="${curve(f.t)}"/>${limb(f.a, sh, 'halo')}${limb(f.a, sh, 'arm')}
  <circle class="head" cx="${f.h[0]}" cy="${f.h[1]}" r="9.5"/></g></svg>`;
}
