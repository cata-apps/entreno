// ---------- GYM ----------
// [id, nombre, grupo, material, clave técnica, descanso (s), músculos 'principales|secundarios' (ver MUSCULOS en figuras-gym.js), unidad]
const EX = [
['banca','Press de banca','Pecho','Barra','Escápulas juntas y pies firmes. Baja la barra a la parte baja del pecho.',150,'pecho|hombro,triceps'],
['inclinado','Press inclinado','Pecho','Mancuernas','Banco a unos 30 grados. Codos a 45 grados del cuerpo.',120,'pecho,hombro|triceps'],
['pressmaq','Press de pecho','Pecho','Máquina','Agarre a la altura del pecho. No despegues los hombros del respaldo.',90,'pecho|hombro,triceps'],
['aperturas','Aperturas en polea','Pecho','Polea','Codos algo flexionados y fijos. Junta las manos delante del pecho.',75,'pecho|hombro'],
['fondos','Fondos en paralelas','Pecho','Peso corporal','Inclínate un poco hacia delante. Baja hasta donde el hombro esté cómodo.',120,'pecho,triceps|hombro'],
['flexiones','Flexiones','Pecho','Peso corporal','Cuerpo en bloque. Pecho cerca del suelo en cada repetición.',75,'pecho|triceps,hombro,abdomen'],
['remo','Remo con barra','Espalda','Barra','Bisagra de cadera y espalda neutra. Lleva la barra al ombligo.',120,'dorsal,trapecio|hombrop,biceps,lumbar'],
['remomanc','Remo a una mano','Espalda','Mancuernas','Tira con el codo hacia la cadera, sin girar el tronco.',90,'dorsal|trapecio,hombrop,biceps'],
['remopolea','Remo sentado en polea','Espalda','Polea','Pecho alto. Junta las escápulas y vuelve despacio.',90,'dorsal,trapecio|hombrop,biceps'],
['jalon','Jalón al pecho','Espalda','Polea','Baja la barra a la clavícula con los codos hacia el suelo.',90,'dorsal|biceps,trapecio'],
['dominadas','Dominadas','Espalda','Peso corporal','Empieza activando las escápulas. Sin balanceo.',150,'dorsal|biceps,trapecio,antebrazo'],
['facepull','Face pull','Hombro','Polea','Cuerda hacia la frente, codos altos, rotación externa al final.',60,'hombrop,trapecio|'],
['militar','Press militar','Hombro','Barra','Glúteos y abdomen firmes. La barra sube cerca de la cara.',150,'hombro|triceps,trapecio,abdomen'],
['hombromanc','Press de hombros','Hombro','Mancuernas','Baja hasta la altura de las orejas sin arquear la espalda.',90,'hombro|triceps,trapecio'],
['laterales','Elevaciones laterales','Hombro','Mancuernas','Sube hasta la altura del hombro guiando con el codo.',60,'hombro|trapecio'],
['pajaros','Pájaros','Hombro','Mancuernas','Tronco inclinado. Abre los brazos sin encoger el cuello.',60,'hombrop|trapecio'],
['curl','Curl con barra','Brazos','Barra','Codos quietos junto al cuerpo. Baja en dos o tres segundos.',75,'biceps|antebrazo'],
['martillo','Curl martillo','Brazos','Mancuernas','Palmas enfrentadas. Sin impulso de cadera.',60,'biceps,antebrazo|'],
['triceps','Extensión de tríceps','Brazos','Polea','Codos pegados al cuerpo y extensión completa.',60,'triceps|'],
['frances','Extensión sobre la cabeza','Brazos','Mancuernas','Codos apuntando al techo. Baja detrás de la cabeza con control.',75,'triceps|'],
['sentadilla','Sentadilla','Pierna','Barra','Rodillas en línea con los pies. Baja controlando y empuja el suelo.',180,'cuadriceps,gluteo|aductores,lumbar,abdomen'],
['frontal','Sentadilla goblet','Pierna','Mancuernas','Mancuerna pegada al pecho y tronco vertical.',90,'cuadriceps,gluteo|aductores,abdomen'],
['prensa','Prensa de piernas','Pierna','Máquina','La lumbar no se despega. No bloquees las rodillas arriba.',120,'cuadriceps,gluteo|aductores'],
['bulgara','Sentadilla búlgara','Pierna','Mancuernas','Baja en vertical con el peso en el pie delantero. Repite con cada pierna.',90,'cuadriceps,gluteo|gluteomed,aductores'],
['zancadas','Zancadas caminando','Pierna','Mancuernas','Pasos largos, rodilla de atrás cerca del suelo. Repeticiones por pierna.',90,'cuadriceps,gluteo|gluteomed,isquios'],
['extension','Extensión de cuádriceps','Pierna','Máquina','Pausa de un segundo arriba y baja despacio.',75,'cuadriceps|'],
['muerto','Peso muerto','Pierna','Barra','Barra pegada a las piernas, espalda neutra. Empuja el suelo.',180,'gluteo,isquios|lumbar,trapecio,dorsal,cuadriceps,antebrazo'],
['rumano','Peso muerto rumano','Pierna','Barra','Lleva la cadera atrás hasta notar los isquios. Espalda neutra.',120,'isquios,gluteo|lumbar,antebrazo'],
['femoral','Curl femoral','Pierna','Máquina','Cadera pegada al asiento. Controla la vuelta.',75,'isquios|gemelo'],
['hipthrust','Hip thrust','Glúteo','Barra','Barbilla recogida. Bloquea arriba con el glúteo, no con la lumbar.',120,'gluteo|isquios,cuadriceps'],
['patada','Patada de glúteo','Glúteo','Polea','Pelvis fija y recorrido corto. Repite con cada pierna.',60,'gluteo|isquios'],
['abductores','Abducción de cadera','Glúteo','Máquina','Abre con control y pausa un segundo.',60,'gluteomed|gluteo'],
['gemelo','Elevación de gemelos','Pierna','Máquina','Estira abajo y pausa arriba.',60,'gemelo|'],
['plancha','Plancha abdominal','Core','Peso corporal','Antebrazos en el suelo, glúteos y abdomen firmes.',60,'abdomen|oblicuos,hombro,gluteo','s'],
['crunch','Crunch en polea','Core','Polea','Acerca las costillas a la pelvis. La cadera no se mueve.',60,'abdomen|oblicuos'],
['piernas','Elevación de piernas','Core','Peso corporal','Redondea la pelvis al subir y evita el balanceo.',60,'abdomen|oblicuos,antebrazo'],
['pallof','Press Pallof','Core','Polea','Resiste el giro con los brazos extendidos. Repite a cada lado.',60,'oblicuos,abdomen|gluteo'],
['contrarios','Brazo y pierna contrarios','Core','Peso corporal','A cuatro patas, alarga un brazo y la pierna contraria sin mover la espalda. Repeticiones por lado.',45,'gluteo,abdomen|lumbar,hombro'],
['alternos','Brazo y pierna alternos, boca arriba','Core','Peso corporal','Baja un brazo y la pierna contraria sin que la espalda se despegue del suelo. Repeticiones por lado.',45,'abdomen|oblicuos'],
['planchalat','Plancha lateral','Core','Peso corporal','Codo bajo el hombro y cadera alta. Apoya las rodillas si lo necesitas. Repite a cada lado.',45,'oblicuos|gluteomed,hombro,abdomen','s'],
['paseo','Paseo con una pesa','Core','Mancuernas','Camina erguida con la pesa en una mano, sin inclinarte. Repite con la otra.',60,'oblicuos,antebrazo|trapecio,gluteomed','s'],
['cajon','Subida al cajón','Pierna','Mancuernas','Pie entero en el cajón. Sube empujando con esa pierna y baja despacio. Repeticiones por pierna.',90,'cuadriceps,gluteo|gluteomed,isquios'],
];
export const EXERCISES = Object.fromEntries(EX.map(([id,name,group,gear,cue,rest,musc,unit]) => {const [prin,sec]=musc.split('|').map(x=>x?x.split(','):[]);return [id,{id,name,group,gear,cue,rest,prin,sec,unit:unit||'reps'}];}));
export const GROUPS = ['Pecho','Espalda','Hombro','Brazos','Pierna','Glúteo','Core'];
const r = (id,name,desc,stretch,list) => ({id,name,desc,stretch,ex:list.map(([id,s,min,max])=>({id,s,min,max}))});
export const ROUTINES = [
r('baseA','Base fuerte A','Sentadilla, remo y glúteo','estira-base',[['contrarios',2,8,8],['frontal',3,8,10],['remopolea',3,10,12],['hipthrust',3,10,12],['pressmaq',3,8,10],['pallof',2,10,10],['paseo',2,30,30]]),
r('baseB','Base fuerte B','Prensa, jalón y una pierna','estira-base',[['alternos',2,8,8],['prensa',3,10,12],['jalon',3,10,12],['cajon',3,8,8],['femoral',2,10,12],['hombromanc',2,8,10],['abductores',2,12,15],['planchalat',2,20,20]]),
r('torsoA','Torso A','Empuje y tirón pesados','estira-torso',[['banca',4,6,8],['remo',4,6,8],['hombromanc',3,8,10],['jalon',3,10,12],['laterales',3,12,15],['curl',3,10,12],['triceps',3,10,12]]),
r('piernaA','Pierna A','Sentadilla y cuádriceps','estira-pierna',[['sentadilla',4,6,8],['rumano',3,8,10],['prensa',3,10,12],['femoral',3,10,12],['gemelo',4,12,15],['plancha',3,40,60]]),
r('torsoB','Torso B','Dominadas, hombro y volumen','estira-torso',[['dominadas',4,5,8],['inclinado',4,8,10],['remopolea',3,10,12],['militar',3,6,8],['facepull',3,12,15],['martillo',3,10,12],['frances',3,10,12]]),
r('piernaB','Pierna B','Glúteo e isquios','estira-pierna',[['hipthrust',4,8,10],['bulgara',3,8,10],['femoral',3,10,12],['extension',3,12,15],['abductores',3,15,20],['crunch',3,12,15]]),
r('fullbody','Cuerpo completo','Para semanas con pocos días','estira-todo',[['sentadilla',3,6,8],['banca',3,6,8],['remomanc',3,8,10],['rumano',3,8,10],['hombromanc',3,8,10],['pallof',3,10,12]]),
];
// Rutinas que se van alternando en «Hoy».
export const CYCLE = ['baseA','baseB'];

// ---------- YOGA ----------
// h: mantener (con unos segundos de preparación). d: los dos lados. v: paso rápido, sin preparación.
const h = (p,s) => [{p,s,prep:PREP}];
const d = (p,s) => [{p,s,prep:PREP,side:'derecho'},{p,s,prep:PREP,side:'izquierdo'}];
const v = (p,s) => [{p,s,prep:0}];
const times = (n,...x) => Array.from({length:n},()=>x.flat()).flat();
export const PREP = 6;
const gatovaca = n => times(n, v('vaca',5), v('gato',5));
const saludo = perro => [v('brazos',6),v('pinza',7),v('media',6),v('plancha',10),v('chaturanga',6),v('arriba',10),v('abajo',perro),v('media',6),v('pinza',7),v('brazos',6),v('montana',9)].flat();
const vinyasa = [v('plancha',8),v('chaturanga',6),v('arriba',10),v('abajo',25)].flat();
const lado = (side,...list) => list.map(([p,s]) => ({p,s,prep:4,side}));
const ambos = (...list) => [...lado('derecho',...list),...vinyasa,...lado('izquierdo',...list),...vinyasa];
const S = (id,name,kind,desc,focus,parts) => ({id,name,kind,desc,focus,steps:parts.flatMap(([part,...st])=>st.flat().map(x=>({...x,part})))});
export const SESSIONS = [
S('flex','Flexibilidad y core','casa','Cadera, piernas y espalda alta, con un bloque corto de core.','Flexibilidad',[
 ['Llegar',h('respira',60),gatovaca(8),d('aguja',45)],
 ['Core',times(2,d('contrarios',40)),times(2,h('toques',40)),times(2,h('puente',40)),d('almeja',40)],
 ['Estirar',d('isquios',60),d('zancada',60),d('cuatro',60),h('mariposa',60),h('cachorro',60),h('esfinge',45)],
 ['Relajación',h('savasana',180)]]),
S('pilates','Pilates suelo','casa','Control del centro, glúteo y cadera, sin material.','Core y glúteo',[
 ['Llegar',h('respira',90),h('bascula',60)],
 ['Boca arriba',times(3,h('puentep',40)),times(3,h('toques',40))],
 ['De lado',times(2,d('almeja',40)),times(2,d('piernalado',40))],
 ['Apoyos',times(2,d('contrarios',40)),times(2,d('planchar',20))],
 ['Cierre',gatovaca(6),h('nino',45),h('respira',60)]]),
S('estira-base','Después de Base fuerte','estirar','Cadera, piernas, glúteo y pecho.','Todo el cuerpo',[
 ['De pie',h('apertura',40),d('cuadriceps',40)],
 ['Suelo',d('zancada',45),h('cachorro',50),d('isquios',50),d('cuatro',45),h('pecho',40)]]),
S('vinyasa','Vinyasa completo','sesion','Saludos al sol, posturas de pie y suelo. La más dinámica.','Todo el cuerpo',[
 ['Llegar',h('facil',75),d('costado',30),gatovaca(6),h('nino',45),h('abajo',50)],
 ['Saludos al sol',h('montana',25),times(4,saludo(30))],
 ['De pie',ambos(['guerrero1',40],['guerrero2',40],['lateral',40]),ambos(['guerrero2',35],['triangulo',45],['zancada',40]),h('silla',40),h('pinza',40),d('arbol',50)],
 ['Suelo',h('esfinge',50),times(2,h('langosta',25)),h('nino',40),times(2,h('puente',40)),d('paloma',60),h('sentada',80),d('supina',60)],
 ['Relajación',h('savasana',240)]]),
S('fuerza','Fuerza y equilibrio','sesion','Core, piernas y equilibrio. Para días sin gym.','Core y piernas',[
 ['Llegar',h('facil',60),gatovaca(6),h('abajo',45)],
 ['Saludos al sol',h('montana',20),times(3,saludo(25))],
 ['Fuerza',times(2,h('plancha',40),d('planchal',25),h('nino',25)),times(3,h('silla',40),h('pinza',20)),ambos(['guerrero1',35],['guerrero3',30],['guerrero2',40])],
 ['Equilibrio',d('arbol',60),d('guerrero3',30),h('malasana',60)],
 ['Suelo',times(3,h('barco',30),h('pecho',15)),times(2,h('langosta',30)),h('camello',35),h('nino',45),h('sentada',75),d('supina',50)],
 ['Relajación',h('savasana',240)]]),
S('caderas','Caderas y espalda','sesion','Ritmo lento y posturas largas para ganar movilidad.','Movilidad',[
 ['Llegar',h('facil',120),d('costado',45),gatovaca(9),d('aguja',60),h('cachorro',75)],
 ['Calentar',h('abajo',60),h('montana',30),saludo(35)],
 ['Caderas',d('zancada',75),d('lagarto',60),d('split',70),h('malasana',90),h('abiertas',90),d('palomad',95)],
 ['Espalda',h('esfinge',80),h('nino',60),times(2,h('puente',45)),d('torsion',70),h('mariposa',100),h('sentada',90)],
 ['Relajación',h('feliz',75),d('supina',80),h('savasana',270)]]),
S('estira-pierna','Después de pierna','estirar','Cuádriceps, isquios, glúteo y gemelo.','Pierna y glúteo',[
 ['De pie',d('cuadriceps',40),h('pinza',50),h('abajo',50)],
 ['Suelo',d('zancada',50),d('split',50),d('palomad',60),h('mariposa',50),d('cuatro',45),h('pecho',45)]]),
S('estira-torso','Después de torso','estirar','Pecho, espalda, hombros y brazos.','Pecho, espalda y brazos',[
 ['De pie',h('apertura',45),h('pinza',40)],
 ['Suelo',gatovaca(4),h('cachorro',60),d('aguja',50),h('nino',50),h('esfinge',45),d('triceps',40),d('costado',40),d('supina',50)]]),
S('estira-todo','Después de cuerpo completo','estirar','Un repaso equilibrado de todo lo que has trabajado.','Todo el cuerpo',[
 ['De pie',h('apertura',40),d('cuadriceps',40),h('pinza',45),h('abajo',45)],
 ['Suelo',d('zancada',45),h('cachorro',50),d('aguja',40),d('palomad',50),d('triceps',35),h('sentada',55),d('supina',50),h('pecho',40)]]),
];
export const duration = s => s.steps.reduce((a,x)=>a+x.s+x.prep,0);
