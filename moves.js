/* Animações de execução: bonecos em vista lateral (ou frontal), pose A ↔ pose B. */
(function(G){
const L={T:44,UA:24,FA:22,TH:30,SH:30};
const R=Math.PI/180;
const dir=(a,l)=>[Math.cos(a*R)*l,Math.sin(a*R)*l];
const ad=(p,v)=>[p[0]+v[0],p[1]+v[1]];
const ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])/R;
function ik(S,T,l1,l2,bend){
  const dx=T[0]-S[0],dy=T[1]-S[1];let d=Math.hypot(dx,dy);
  d=Math.min(l1+l2-.01,Math.max(Math.abs(l1-l2)+.01,d));
  const a=Math.atan2(dy,dx),c=(l1*l1+d*d-l2*l2)/(2*l1*d),al=Math.acos(Math.max(-1,Math.min(1,c)));
  const j=[S[0]+Math.cos(a+bend*al)*l1,S[1]+Math.sin(a+bend*al)*l1];
  return[j,ad(j,dir(ang(j,T),l2))];
}
/* --- cenário (estático) --- */
const bench=(x,w,y)=>`<rect class="eq" x="${x}" y="${y}" width="${w}" height="7" rx="2"/><path class="eql" d="M${x+8} ${y+7}V150M${x+w-8} ${y+7}V150"/>`;
const col=(x)=>`<path class="eql" d="M${x} 150V0"/>`;
const pul=(x,y)=>`<circle class="eq" cx="${x}" cy="${y}" r="4"/>`;
const SC={
 bench:bench(30,96,114),
 incline:`<path class="eq" d="M74 118L80 112L124 80L128 86L84 120Z"/><rect class="eq" x="58" y="114" width="28" height="7" rx="2"/><path class="eql" d="M66 121V150M100 104V150"/>`,
 flyb:`<rect class="eq" x="84" y="104" width="32" height="10" rx="2"/><path class="eql" d="M92 114V150M108 114V150"/>`,
 seatback:`<rect class="eq" x="66" y="115" width="42" height="7" rx="2"/><path class="eq" d="M80 115h5v-58h-5z"/><path class="eql" d="M74 122V150M100 122V150"/>`,
 seat:`<rect class="eq" x="64" y="115" width="44" height="7" rx="2"/><path class="eql" d="M86 122V150"/>`,
 row1:bench(128,52,118),
 seatrow:`<rect class="eq" x="44" y="130" width="50" height="8" rx="2"/><path class="eql" d="M52 138V150M86 138V150M132 118V150"/>${col(184)}${pul(178,110)}`,
 pulldown:`<rect class="eq" x="72" y="118" width="44" height="7" rx="2"/><circle class="eq" cx="120" cy="104" r="5"/><path class="eql" d="M94 125V150M120 104V125M100 4H172"/>${col(172)}${pul(100,4)}`,
 pullup:`<path class="eql" d="M60 6H170"/><circle class="eq" cx="110" cy="7" r="4"/>`,
 sapd:col(178)+pul(170,10),
 face:col(188)+pul(181,38),
 push:col(162)+pul(152,6),
 cross:`<path class="eql" d="M16 150V0M184 150V0"/>${pul(22,8)}${pul(178,8)}`,
 conc:bench(56,56,118),
 dip:bench(30,46,112),
 mat:`<rect class="eq" x="24" y="148" width="126" height="3" rx="1.5"/>`,
 legpress:`<path class="eq" d="M90 122L84 128L36 88L42 82Z"/><rect class="eq" x="66" y="124" width="36" height="7" rx="2"/><path class="eql" d="M84 131V150M98 120L172 46M150 68V150"/>`,
 legext:`<rect class="eq" x="62" y="114" width="58" height="8" rx="2"/><path class="eq" d="M62 114h6v-46h-6z"/><path class="eql" d="M90 122V150"/>`,
 legcurl:`<rect class="eq" x="62" y="114" width="58" height="8" rx="2"/><path class="eq" d="M62 114h6v-46h-6z"/><circle class="eq" cx="114" cy="102" r="5"/><path class="eql" d="M90 122V150"/>`,
 lying:`<rect class="eq" x="34" y="116" width="96" height="7" rx="2"/><path class="eql" d="M44 123V150M120 123V150"/>`,
 thrust:`<rect class="eq" x="22" y="108" width="40" height="8" rx="2"/><path class="eql" d="M30 116V150M54 116V150"/>`,
 bulg:bench(28,44,110),
 calfseat:`<rect class="eq" x="60" y="115" width="40" height="7" rx="2"/><path class="eql" d="M80 122V150M124 150V143"/>`,
 calf:`<rect class="eq" x="96" y="148" width="26" height="4" rx="1"/>`
};
/* --- movimentos --- */
const M={
 squat:{sc:'',w:['bar','W'],A:{p:[100,89],t:-88,f:[100,148],ua:130,fa:-40},B:{p:[80,121],t:-52,f:[100,148],ua:130,fa:-40},
  c:['Barra apoiada no trapézio, pés na largura dos ombros.','Desça levando o quadril para trás, joelhos na direção dos pés.','Coxas pelo menos paralelas ao chão; suba empurrando o chão.']},
 deadlift:{sc:'',w:['bar','W'],A:{p:[100,89],t:-88,f:[100,148],h:[104,92]},B:{p:[86,110],t:-22,f:[100,148],h:[118,137]},
  c:['Barra rente às canelas, coluna neutra.','Empurre o chão com as pernas e estenda o quadril ao mesmo tempo.','Desça com a barra encostada nas pernas.']},
 stiff:{sc:'',w:['bar','W'],A:{p:[100,89],t:-88,f:[100,148],h:[104,92]},B:{p:[86,95],t:-8,f:[100,148],h:[126,129]},
  c:['Joelhos levemente flexionados e fixos.','Leve o quadril para trás, barra deslizando nas coxas.','Sinta o alongamento posterior e volte contraindo o glúteo.']},
 lunge:{sc:'',w:['db','W'],A:{p:[100,91],t:-90,f:[124,148],f2:[76,148],ua:92,fa:90},B:{p:[100,121],t:-88,f:[124,148],f2:[76,148],ua:92,fa:90},
  c:['Passo largo, tronco ereto.','Desça até o joelho de trás quase tocar o chão.','Suba empurrando com o calcanhar da frente.']},
 bulg:{sc:'bulg',w:['db','W'],A:{p:[106,90],t:-90,f:[124,148],f2:[64,108],ua:92,fa:90},B:{p:[100,119],t:-86,f:[124,148],f2:[64,108],ua:92,fa:90},
  c:['Peito do pé de trás apoiado no banco.','Desça na vertical com o peso na perna da frente.','Joelho da frente alinhado com o pé.']},
 legpress:{sc:'legpress',w:['plate','A'],A:{p:[80,122],t:-140,f:[123,80],h:[86,124],tr:[-4,-10]},B:{p:[80,122],t:-140,f:[105,98],h:[86,124],tr:[-4,-10]},
  c:['Costas e quadril colados no encosto.','Desça até ~90° nos joelhos, sem tirar o quadril do banco.','Empurre sem travar totalmente os joelhos.']},
 legext:{sc:'legext',w:['pad','A'],A:{p:[92,110],t:-96,th:0,sh:90,h:[100,118]},B:{p:[92,110],t:-96,th:0,sh:-4,h:[100,118]},
  c:['Joelho alinhado com o eixo da máquina.','Estenda as pernas e segure 1 segundo no topo.','Desça controlando o peso.']},
 legcurl:{sc:'legcurl',w:['pad','A'],A:{p:[92,110],t:-96,th:0,sh:-4,h:[100,118]},B:{p:[92,110],t:-96,th:0,sh:100,h:[100,118]},
  c:['Coxas presas pelo apoio, joelho no eixo.','Flexione puxando o rolo para baixo.','Volte devagar até estender.']},
 lyingcurl:{sc:'lying',w:['pad','A'],A:{p:[92,110],t:180,th:2,sh:0,h:[40,124]},B:{p:[92,110],t:180,th:2,sh:-86,h:[40,124]},
  c:['Deitado de bruços, joelhos logo após o banco.','Traga o rolo em direção ao glúteo.','Quadril colado no banco o tempo todo.']},
 thrust:{sc:'thrust',w:['bar','P'],A:{p:[90,140],t:-131,f:[124,148],h:[92,138]},B:{p:[104,112],t:-172,f:[124,148],h:[104,110]},
  c:['Parte alta das costas apoiada no banco, barra no quadril (use proteção).','Suba o quadril até alinhar tronco e coxas.','Contraia o glúteo no topo e desça controlado.']},
 calf:{sc:'calf',w:['bar','W'],A:{p:[100,89],t:-90,f:[100,146],toe:[114,148],ua:130,fa:-40},B:{p:[100,80],t:-90,f:[100,137],toe:[114,148],ua:130,fa:-40},
  c:['Ponta dos pés no degrau, calcanhar livre.','Suba o máximo que puder e segure 1 segundo.','Desça alongando bem a panturrilha.']},
 calfseat:{sc:'calfseat',w:['pad','K'],A:{p:[84,111],t:-90,f:[118,144],toe:[130,145],h:[110,104]},B:{p:[84,111],t:-90,f:[118,136],toe:[130,145],h:[110,104]},
  c:['Apoio sobre a parte baixa das coxas.','Eleve os calcanhares o máximo possível.','Desça devagar, amplitude completa.']},
 bench:{sc:'bench',w:['bar','W'],A:{p:[72,108],t:0,f:[44,148],h:[115,62],ab:-1},B:{p:[72,108],t:0,f:[44,148],h:[112,97],ab:-1},
  c:['Escápulas encaixadas e pés firmes no chão.','Desça a barra até a linha do peito.','Empurre para cima sem tirar o quadril do banco.']},
 incline:{sc:'incline',w:['bar','W'],A:{p:[80,112],t:-35,f:[50,148],h:[122,44],ab:-1},B:{p:[80,112],t:-35,f:[50,148],h:[120,80],ab:-1},
  c:['Banco entre 30° e 45°.','Desça até a parte alta do peito.','Empurre na vertical, cotovelos levemente fechados.']},
 fly:{v:'front',sc:'flyb',w:['db','W'],A:{p:[100,144],ly:1,ua:-96,fa:-104},B:{p:[100,144],ly:1,ua:6,fa:18},
  c:['Deitado no banco, halteres acima do peito (vista dos pés).','Abra os braços em arco, cotovelos levemente flexionados.','Volte "abraçando" até os halteres se encontrarem.']},
 pushup:{sc:'',w:[],A:{p:[84,123],t:-26,f:[30,148],h:[124,148]},B:{p:[88,135],t:-14,f:[30,148],h:[124,148]},
  c:['Mãos um pouco além da largura dos ombros.','Corpo reto como uma prancha.','Desça até o peito quase tocar o chão e empurre.']},
 ohpseat:{sc:'seatback',w:['db','W'],A:{p:[92,113],t:-92,f:[126,148],h:[98,62],ab:-1},B:{p:[92,113],t:-92,f:[126,148],h:[94,24],ab:-1},
  c:['Costas apoiadas, halteres na altura das orelhas.','Empurre para cima até quase estender.','Desça controlando até a altura inicial.']},
 ohp:{sc:'',w:['bar','W'],A:{p:[100,89],t:-90,f:[100,148],h:[108,47],ab:-1},B:{p:[100,89],t:-90,f:[100,148],h:[102,2],ab:-1},
  c:['Em pé, abdômen e glúteos contraídos.','Empurre a barra acima da cabeça.','Desça até a altura do queixo/clavícula.']},
 latraise:{v:'front',sc:'',w:['db','W'],A:{p:[100,89],ua:80,fa:84},B:{p:[100,89],ua:-4,fa:-2},
  c:['Cotovelos levemente flexionados.','Eleve os braços pelas laterais até a altura dos ombros.','Desça devagar, sem balançar o tronco.']},
 revfly:{v:'front',sc:'',w:['db','W'],A:{p:[100,89],ua:82,fa:86},B:{p:[100,89],ua:2,fa:4},
  c:['Tronco inclinado à frente (ou no peck deck invertido).','Abra os braços para trás, juntando as escápulas.','Volte controlando.']},
 frontraise:{sc:'',w:['db','W'],A:{p:[100,89],t:-90,f:[100,148],ua:88,fa:90},B:{p:[100,89],t:-90,f:[100,148],ua:-6,fa:-8},
  c:['Em pé, halteres à frente das coxas.','Eleve à frente até a altura dos ombros.','Desça sem embalo.']},
 shrug:{v:'front',sc:'',w:['db','W'],A:{p:[100,89],ua:93,fa:90,sy:0},B:{p:[100,89],ua:93,fa:90,sy:-8},
  c:['Braços estendidos ao lado do corpo.','Suba os ombros em direção às orelhas.','Segure 1 segundo e desça.']},
 cross:{v:'front',sc:'cross',w:['db','W'],cab:[22,8],A:{p:[100,89],ua:-28,fa:-16},B:{p:[100,89],ua:112,fa:156},
  c:['Um passo à frente, tronco levemente inclinado.','Traga as mãos para baixo e para o centro, em arco.','Volte abrindo devagar.']},
 row:{sc:'',w:['bar','W'],A:{p:[86,100],t:-22,f:[100,148],h:[124,132]},B:{p:[86,100],t:-22,f:[100,148],h:[106,104]},
  c:['Tronco inclinado ~45°, coluna neutra.','Puxe a barra em direção ao umbigo.','Junte as escápulas e desça controlando.']},
 row1:{sc:'row1',w:['db','W'],A:{p:[86,100],t:-22,f:[100,148],h:[124,132]},B:{p:[86,100],t:-22,f:[100,148],h:[106,104]},
  c:['Uma mão e um joelho apoiados no banco.','Puxe o halter em direção ao quadril.','Cotovelo rente ao corpo; desça alongando.']},
 seatrow:{sc:'seatrow',w:['dot','W'],cab:[178,110],A:{p:[70,128],t:-72,f:[128,140],h:[124,104]},B:{p:[70,128],t:-92,f:[128,140],h:[90,108]},
  c:['Pés na plataforma, joelhos levemente flexionados.','Puxe o triângulo até o abdômen.','Peito aberto; volte estendendo os braços.']},
 pulldown:{sc:'pulldown',w:['dot','W'],cab:[100,4],A:{p:[95,118],t:-95,f:[126,148],h:[100,20],ab:-1},B:{p:[95,118],t:-100,f:[126,148],h:[108,74],ab:1},
  c:['Coxas presas sob o apoio, pegada um pouco além dos ombros.','Puxe a barra até a parte alta do peito.','Suba controlando até estender os braços.']},
 pullup:{sc:'pullup',w:[],A:{p:[106,96],t:-92,f:[94,146],h:[110,9],ab:-1},B:{p:[104,62],t:-92,f:[94,114],h:[110,9],ab:1},
  c:['Pegada pronada, um pouco além dos ombros.','Puxe até o queixo passar a barra.','Desça até estender os braços.']},
 sapd:{sc:'sapd',w:['dot','W'],cab:[170,10],A:{p:[100,89],t:-78,f:[100,148],h:[146,36]},B:{p:[100,89],t:-80,f:[100,148],h:[114,94]},
  c:['Braços quase estendidos, tronco levemente inclinado.','Leve a barra até as coxas usando as costas.','Volte devagar até a altura da cabeça.']},
 face:{sc:'face',w:['dot','W'],cab:[181,38],A:{p:[100,89],t:-92,f:[100,148],h:[150,40],ab:-1},B:{p:[100,89],t:-92,f:[100,148],h:[112,32],ab:-1},
  c:['Polia na altura do rosto, corda com as duas mãos.','Puxe em direção ao rosto abrindo os cotovelos.','Gire os ombros para fora no fim.']},
 pushdown:{sc:'push',w:['dot','W'],cab:[152,6],A:{p:[100,89],t:-84,f:[100,148],h:[118,58]},B:{p:[100,89],t:-84,f:[100,148],h:[114,95]},
  c:['Cotovelos colados ao corpo e fixos.','Estenda os braços até embaixo, abrindo a corda.','Suba só até ~90° no cotovelo.']},
 curl:{sc:'',w:['bar','W'],A:{p:[100,89],t:-90,f:[100,148],ua:94,fa:94},B:{p:[100,89],t:-90,f:[100,148],ua:96,fa:-76},
  c:['Cotovelos fixos ao lado do corpo.','Flexione até a barra chegar perto dos ombros.','Desça devagar, sem balançar.']},
 hammer:{sc:'',w:['db','W'],A:{p:[100,89],t:-90,f:[100,148],ua:94,fa:94},B:{p:[100,89],t:-90,f:[100,148],ua:96,fa:-76},
  c:['Pegada neutra (palmas viradas uma para a outra).','Suba sem girar o punho.','Cotovelos fixos ao lado do corpo.']},
 conc:{sc:'conc',w:['db','W'],A:{p:[82,114],t:-58,f:[118,148],ua:78,fa:86},B:{p:[82,114],t:-58,f:[118,148],ua:78,fa:-96},
  c:['Sentado, cotovelo apoiado na parte interna da coxa.','Flexione até o halter chegar perto do ombro.','Desça até estender totalmente.']},
 skull:{sc:'bench',w:['bar','W'],A:{p:[72,108],t:0,f:[44,148],ua:-80,fa:-86},B:{p:[72,108],t:0,f:[44,148],ua:-80,fa:78},
  c:['Braços apontando para o teto, cotovelos fixos.','Desça a barra em direção à testa.','Estenda os cotovelos para voltar.']},
 dip:{sc:'dip',w:[],A:{p:[84,110],t:-93,f:[150,146],h:[72,111]},B:{p:[86,134],t:-95,f:[150,146],h:[72,111]},
  c:['Mãos na borda do banco, quadril perto dele.','Desça até ~90° nos cotovelos.','Empurre o banco para subir.']},
 plank:{sc:'mat',w:[],A:{p:[88,133],t:-14,f:[30,147],h:[150,147]},B:{p:[88,129],t:-16,f:[30,147],h:[150,147]},
  c:['Antebraços no chão, cotovelos abaixo dos ombros.','Corpo em linha reta, abdômen e glúteos contraídos.','Respire normalmente e segure o tempo pedido.']},
 crunch:{sc:'mat',w:[],A:{p:[94,141],t:180,f:[128,147],hr:[6,-8]},B:{p:[94,141],t:-146,f:[128,147],hr:[6,-8]},
  c:['Deitado, joelhos flexionados, mãos atrás da cabeça.','Suba só as escápulas, contraindo o abdômen.','Desça devagar sem relaxar totalmente.']}
};
/* --- exercício → movimento + aparelho --- */
const EX={
 'Agachamento livre':['squat','Barra livre no rack (gaiola)'],
 'Supino reto':['bench','Banco reto + barra'],
 'Remada curvada':['row','Barra livre'],
 'Desenvolvimento com halteres':['ohpseat','Halteres + banco com encosto'],
 'Prancha':['plank','Colchonete'],
 'Levantamento terra romeno':['stiff','Barra livre'],
 'Supino inclinado com halteres':['incline','Halteres + banco inclinado'],
 'Puxada frontal':['pulldown','Pulley alto (puxador) com barra'],
 'Afundo':['lunge','Halteres'],
 'Rosca direta':['curl','Barra reta ou W'],
 'Leg press':['legpress','Leg press 45°'],
 'Flexão de braço':['pushup','Peso corporal'],
 'Remada baixa':['seatrow','Remada baixa na polia (triângulo)'],
 'Elevação lateral':['latraise','Halteres'],
 'Abdominal crunch':['crunch','Colchonete'],
 'Desenvolvimento militar':['ohp','Barra livre (em pé)'],
 'Tríceps corda':['pushdown','Polia alta com corda'],
 'Stiff':['stiff','Barra livre'],
 'Cadeira flexora':['legcurl','Cadeira flexora'],
 'Panturrilha em pé':['calf','Máquina de panturrilha em pé'],
 'Supino inclinado':['incline','Banco inclinado + barra'],
 'Barra fixa':['pullup','Barra fixa'],
 'Crucifixo':['fly','Halteres + banco reto'],
 'Remada unilateral':['row1','Halter + banco reto'],
 'Rosca martelo':['hammer','Halteres'],
 'Levantamento terra':['deadlift','Barra livre + anilhas'],
 'Agachamento búlgaro':['bulg','Halteres + banco'],
 'Cadeira extensora':['legext','Cadeira extensora'],
 'Mesa flexora':['lyingcurl','Mesa flexora'],
 'Elevação pélvica':['thrust','Banco + barra (com proteção)'],
 'Panturrilha sentado':['calfseat','Panturrilha sentado (gêmeos sentado)'],
 'Crossover':['cross','Crossover (polias altas)'],
 'Pulldown':['sapd','Polia alta com barra reta'],
 'Elevação frontal':['frontraise','Halteres'],
 'Crucifixo inverso':['revfly','Halteres ou peck deck invertido'],
 'Encolhimento':['shrug','Halteres'],
 'Tríceps testa':['skull','Barra W + banco reto'],
 'Rosca concentrada':['conc','Halter + banco'],
 'Mergulho no banco':['dip','Banco reto'],
 'Face pull':['face','Polia na altura do rosto com corda'],
 'Puxada triângulo':['pulldown','Pulley alto com triângulo']
};
/* --- interpolação + desenho --- */
function lerp(a,b,e){if(Array.isArray(a))return a.map((v,i)=>v+(b[i]-v)*e);if(typeof a==='number')return a+(b-a)*e;return a}
function mix(A,B,e){const o={};for(const k in A)o[k]=k in B?lerp(A[k],B[k],e):A[k];return o}
const P2=p=>p[0].toFixed(1)+' '+p[1].toFixed(1);
const wt={
 bar:(p)=>`<circle class="wt" cx="${p[0]}" cy="${p[1]}" r="11"/><circle class="wth" cx="${p[0]}" cy="${p[1]}" r="2.5"/>`,
 db:(p)=>`<rect class="wt" x="${p[0]-7}" y="${p[1]-4}" width="14" height="8" rx="3"/>`,
 dot:(p)=>`<circle class="wt" cx="${p[0]}" cy="${p[1]}" r="4"/>`,
 pad:(p)=>`<circle class="wt" cx="${p[0]}" cy="${p[1]}" r="6"/>`,
 plate:(p)=>`<path class="wtl" d="M${p[0]-14} ${p[1]-16}L${p[0]+8} ${p[1]+6}"/>`
};
function side(m,e){
 const s=mix(m.A,m.B,e),J={};
 J.P=s.p;J.N=ad(J.P,dir(s.t,L.T));J.H=ad(J.N,dir(s.t,13));
 if(s.h||s.hr){const T=s.h||ad(J.N,s.hr);[J.E,J.W]=ik(J.N,T,L.UA,L.FA,s.ab??1)}
 else{J.E=ad(J.N,dir(s.ua,L.UA));J.W=ad(J.E,dir(s.fa,L.FA))}
 if(s.f)[J.K,J.A]=ik(J.P,s.f,L.TH,L.SH,s.lb??-1);else{J.K=ad(J.P,dir(s.th,L.TH));J.A=ad(J.K,dir(s.sh,L.SH))}
 const toe=(K,A)=>s.toe?s.toe:s.tr?ad(A,s.tr):A[1]>=143?[A[0]+12,150]:ad(A,dir(ang(K,A)-90,11));
 let o=SC[m.sc]||'';
 if(m.cab)o+=`<path class="cb" d="M${m.cab[0]} ${m.cab[1]}L${P2(J.W)}"/>`;
 if(s.f2){const[K2,A2]=ik(J.P,s.f2,L.TH,L.SH,s.lb2??-1);o+=`<path class="bd far" d="M${P2(J.P)}L${P2(K2)}L${P2(A2)}L${P2(toe(K2,A2))}"/>`}
 o+=`<path class="bd" d="M${P2(J.P)}L${P2(J.K)}L${P2(J.A)}L${P2(toe(J.K,J.A))}"/>`;
 o+=`<path class="bd" d="M${P2(J.P)}L${P2(J.N)}"/><circle class="hd" cx="${J.H[0].toFixed(1)}" cy="${J.H[1].toFixed(1)}" r="9"/>`;
 o+=`<path class="bd" d="M${P2(J.N)}L${P2(J.E)}L${P2(J.W)}"/>`;
 if(m.w[0])o+=wt[m.w[0]](J[m.w[1]].map(v=>+v.toFixed(1)));
 return o;
}
function front(m,e){
 const s=mix(m.A,m.B,e),x=s.p[0],N=[x,s.p[1]-L.T],sy=s.sy||0,mir=a=>180-a;
 const SRt=[x+13,N[1]+3+sy],SLt=[x-13,N[1]+3+sy];
 const ER=ad(SRt,dir(s.ua,L.UA)),WR=ad(ER,dir(s.fa,L.FA)),EL=ad(SLt,dir(mir(s.ua),L.UA)),WL=ad(EL,dir(mir(s.fa),L.FA));
 let o=SC[m.sc]||'';
 if(m.cab)o+=`<path class="cb" d="M${m.cab[0]} ${m.cab[1]}L${P2(WR)}M${200-m.cab[0]} ${m.cab[1]}L${P2(WL)}"/>`;
 if(s.ly){o+=`<circle class="hd" cx="${x}" cy="${N[1]-4}" r="9"/><path class="bd" d="M${P2(SLt)}L${P2(SRt)}"/>`}
 else{
  o+=`<path class="bd" d="M${x-8} ${s.p[1]}L${x-10} 148M${x+8} ${s.p[1]}L${x+10} 148M${x-9} ${s.p[1]}H${x+9}M${x} ${s.p[1]}L${P2(N)}M${P2(SLt)}L${x} ${N[1]+sy*.3}L${P2(SRt)}"/>`;
  o+=`<circle class="hd" cx="${x}" cy="${N[1]-12}" r="9"/>`;
 }
 o+=`<path class="bd" d="M${P2(SRt)}L${P2(ER)}L${P2(WR)}M${P2(SLt)}L${P2(EL)}L${P2(WL)}"/>`;
 if(m.w[0])o+=wt[m.w[0]](WR.map(v=>+v.toFixed(1)))+wt[m.w[0]](WL.map(v=>+v.toFixed(1)));
 return o;
}
function frame(id,e){const m=M[id];if(!m)return'';return'<path class="gr" d="M8 150H192"/>'+(m.v==='front'?front(m,e):side(m,e))}
const ease=u=>{u=u%1;const k=u<.15?0:u<.5?(u-.15)/.35:u<.65?1:1-(u-.65)/.35;return(1-Math.cos(Math.PI*k))/2};
G.MOVES={M,EX,frame,ease,info:n=>{const x=EX[n];return x?{id:x[0],eq:x[1],cues:M[x[0]].c,front:M[x[0]].v==='front'}:null}};
})(typeof window!=='undefined'?window:globalThis);
