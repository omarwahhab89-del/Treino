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
 bench:bench(74,96,114),
 lyingR:`<rect class="eq" x="70" y="116" width="96" height="7" rx="2"/><path class="eql" d="M80 123V150M156 123V150"/>`,
 incline:`<path class="eq" d="M126 118L120 112L76 80L72 86L116 120Z"/><rect class="eq" x="114" y="114" width="28" height="7" rx="2"/><path class="eql" d="M134 121V150M100 104V150"/>`,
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
 calf:`<rect class="eq" x="96" y="148" width="26" height="4" rx="1"/>`,
 abd:`<rect class="eq" x="72" y="96" width="56" height="10" rx="4"/><rect class="eq" x="64" y="110" width="72" height="8" rx="3"/><path class="eql" d="M100 118V150M84 150h32"/>`,
 kick:`<path class="eql" d="M150 150V30M144 62h12"/><circle class="eq" cx="150" cy="146" r="4"/>`,
 tread:`<rect class="eq" x="40" y="147" width="128" height="6" rx="3"/><path class="eql" d="M160 147L150 56M140 56h20"/>`,
 bike:`<circle class="eql" cx="128" cy="132" r="15" fill="none"/><path class="eql" d="M92 106L104 136L128 132L140 84M84 104h18M134 84h12M104 136L110 128"/>`
};
/* --- movimentos --- */
const M={
 squat:{sc:'',wb:1,w:['bar','W'],A:{p:[100,89],t:-88,f:[100,148],hr:[-8,8],ab:-1},B:{p:[80,121],t:-52,f:[100,148],hr:[-6,4],ab:-1},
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
 lyingcurl:{sc:'lyingR',w:['pad','A'],A:{p:[108,110],t:0,th:178,sh:180,h:[160,124],ab:-1},B:{p:[108,110],t:0,th:178,sh:266,h:[160,124],ab:-1},
  c:['Deitado de bruços, joelhos logo após o banco.','Traga o rolo em direção ao glúteo.','Quadril colado no banco o tempo todo.']},
 thrust:{sc:'thrust',w:['bar','P'],A:{p:[90,140],t:-131,f:[124,148],h:[92,138]},B:{p:[104,112],t:-172,f:[124,148],h:[104,110]},
  c:['Parte alta das costas apoiada no banco, barra no quadril (use proteção).','Suba o quadril até alinhar tronco e coxas.','Contraia o glúteo no topo e desça controlado.']},
 calf:{sc:'calf',wb:1,w:['bar','W'],A:{p:[100,89],t:-90,f:[100,146],toe:[114,148],hr:[-8,8],ab:-1},B:{p:[100,80],t:-90,f:[100,137],toe:[114,148],hr:[-8,8],ab:-1},
  c:['Ponta dos pés no degrau, calcanhar livre.','Suba o máximo que puder e segure 1 segundo.','Desça alongando bem a panturrilha.']},
 calfseat:{sc:'calfseat',w:['pad','K'],A:{p:[84,111],t:-90,f:[118,144],toe:[130,145],h:[110,104]},B:{p:[84,111],t:-90,f:[118,136],toe:[130,145],h:[110,104]},
  c:['Apoio sobre a parte baixa das coxas.','Eleve os calcanhares o máximo possível.','Desça devagar, amplitude completa.']},
 bench:{sc:'bench',w:['bar','W'],A:{p:[138,108],t:180,th:20,sh:90,h:[95,63],ab:1},B:{p:[138,108],t:180,th:20,sh:90,h:[115,96],ab:1},
  c:['Escápulas encaixadas e pés firmes no chão.','Desça a barra até a linha do peito.','Empurre para cima sem tirar o quadril do banco.']},
 incline:{sc:'incline',w:['bar','W'],A:{p:[120,112],t:-145,th:15,sh:95,h:[86,42],ab:1},B:{p:[120,112],t:-145,th:15,sh:95,h:[104,77],ab:1},
  c:['Banco entre 30° e 45°.','Desça até a parte alta do peito.','Empurre na vertical, cotovelos levemente fechados.']},
 fly:{v:'front',sc:'',top:1,w:['db','W'],A:{p:[100,96],top:1,as:.3,ua:100,fa:80},B:{p:[100,96],top:1,as:1,ua:4,fa:14},
  c:['Deitado no banco, halteres acima do peito (vista de cima).','Abra os braços em arco, cotovelos levemente flexionados.','Volte "abraçando" até os halteres se encontrarem.']},
 pushup:{sc:'',w:[],A:{p:[86,121],t:-26,f:[28,141],toe:[33,150],h:[124,148]},B:{p:[88,135],t:-14,f:[28,141],toe:[33,150],h:[124,148]},
  c:['Mãos um pouco além da largura dos ombros.','Corpo reto como uma prancha.','Desça até o peito quase tocar o chão e empurre.']},
 ohpseat:{sc:'seatback',w:['db','W'],A:{p:[92,113],t:-92,f:[126,148],h:[97,64],ab:1},B:{p:[92,113],t:-92,f:[126,148],h:[93,25],ab:1},
  c:['Costas apoiadas, halteres na altura das orelhas.','Empurre para cima até quase estender.','Desça controlando até a altura inicial.']},
 ohp:{sc:'',w:['bar','W'],A:{p:[100,89],t:-90,f:[100,148],h:[107,44],ab:1},B:{p:[100,89],t:-90,f:[100,148],h:[102,1],ab:1},
  c:['Em pé, abdômen e glúteos contraídos.','Empurre a barra acima da cabeça.','Desça até a altura do queixo/clavícula.']},
 latraise:{v:'front',sc:'',w:['db','W'],A:{p:[100,89],ua:80,fa:84},B:{p:[100,89],ua:-4,fa:-2},
  c:['Cotovelos levemente flexionados.','Eleve os braços pelas laterais até a altura dos ombros.','Desça devagar, sem balançar o tronco.']},
 revfly:{v:'front',sc:'',w:['db','W'],A:{p:[100,93],bo:1,ua:84,fa:88},B:{p:[100,93],bo:1,ua:-8,fa:-4},
  c:['Tronco inclinado à frente (ou no peck deck invertido).','Abra os braços para trás, juntando as escápulas.','Volte controlando.']},
 frontraise:{sc:'',w:['db','W'],A:{p:[100,89],t:-90,f:[100,148],ua:88,fa:90},B:{p:[100,89],t:-90,f:[100,148],ua:-6,fa:-8},
  c:['Em pé, halteres à frente das coxas.','Eleve à frente até a altura dos ombros.','Desça sem embalo.']},
 shrug:{v:'front',sc:'',w:['db','W'],A:{p:[100,89],ua:93,fa:90,sy:0},B:{p:[100,89],ua:93,fa:90,sy:-8},
  c:['Braços estendidos ao lado do corpo.','Suba os ombros em direção às orelhas.','Segure 1 segundo e desça.']},
 cross:{v:'front',sc:'cross',w:['db','W'],cab:[22,8],A:{p:[100,89],ua:-28,fa:-16},B:{p:[100,89],ua:100,fa:110},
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
 skull:{sc:'bench',w:['bar','W'],A:{p:[138,108],t:180,th:20,sh:90,ua:-98,fa:-92},B:{p:[138,108],t:180,th:20,sh:90,ua:-100,fa:-232},
  c:['Braços apontando para o teto, cotovelos fixos.','Desça a barra em direção à testa.','Estenda os cotovelos para voltar.']},
 dip:{sc:'dip',w:[],A:{p:[84,110],t:-93,f:[120,147],h:[72,111]},B:{p:[86,134],t:-95,f:[120,147],h:[72,111]},
  c:['Mãos na borda do banco, quadril perto dele.','Desça até ~90° nos cotovelos.','Empurre o banco para subir.']},
 plank:{sc:'mat',w:[],A:{p:[88,133],t:-14,f:[28,141],toe:[33,150],h:[150,147]},B:{p:[88,129],t:-16,f:[28,141],toe:[33,150],h:[150,147]},
  c:['Antebraços no chão, cotovelos abaixo dos ombros.','Corpo em linha reta, abdômen e glúteos contraídos.','Respire normalmente e segure o tempo pedido.']},
 crunch:{sc:'mat',w:[],A:{p:[94,141],t:180,f:[128,147],hr:[6,-8]},B:{p:[94,141],t:214,f:[128,147],hr:[6,-8]},
  c:['Deitado, joelhos flexionados, mãos atrás da cabeça.','Suba só as escápulas, contraindo o abdômen.','Desça devagar sem relaxar totalmente.']}
};
Object.assign(M,{
 airsquat:{sc:'',w:[],A:{p:[100,89],t:-88,f:[100,148],ua:-4,fa:-4},B:{p:[80,121],t:-56,f:[100,148],ua:-14,fa:-12},
  c:['Pés na largura dos ombros, braços à frente.','Desça levando o quadril para trás, como se fosse sentar.','Suba empurrando o chão, sem tirar os calcanhares.']},
 rowdb:{sc:'',w:['db','W'],A:{p:[86,100],t:-22,f:[100,148],h:[124,132]},B:{p:[86,100],t:-22,f:[100,148],h:[106,104]},
  c:['Um halter em cada mão, tronco inclinado ~45°.','Puxe os halteres em direção ao quadril.','Junte as escápulas e desça controlando.']},
 sumo:{v:'front',sc:'',w:['db','W'],A:{p:[100,89],ax:24,kx:16,ky:30,ua:96,fa:84},B:{p:[100,113],ax:24,kx:27,ky:17,ua:96,fa:84},
  c:['Pés bem afastados, pontas viradas para fora.','Desça com o tronco ereto, joelhos abrindo na direção dos pés.','Suba contraindo glúteos e parte interna da coxa.']},
 abd:{v:'front',sc:'abd',w:[],A:{p:[100,112],ax:9,kx:8,ky:9,ua:104,fa:80},B:{p:[100,112],ax:23,kx:24,ky:9,ua:104,fa:80},
  c:['Sentado, costas apoiadas, almofadas por fora dos joelhos.','Abra as pernas empurrando as almofadas para fora.','Segure 1 segundo e volte devagar.']},
 jack:{v:'front',sc:'',w:[],A:{p:[100,89],ax:8,kx:7,ua:82,fa:86},C:{p:[100,89],ax:16,kx:11,ua:-2,fa:-6},B:{p:[100,89],ax:25,kx:15.5,ua:-104,fa:-100},
  c:['Em pé, pés juntos e braços ao lado do corpo.','Salte abrindo as pernas e levando os braços acima da cabeça.','Salte de volta à posição inicial, em ritmo constante.']},
 kick:{sc:'kick',w:[],A:{p:[104,89],t:-80,f:[106,148],f2:[100,146],h:[148,66]},B:{p:[104,89],t:-74,f:[106,148],f2:[50,112],h:[148,66]},
  c:['Tornozeleira presa na polia baixa, mãos apoiadas na máquina.','Leve a perna para trás e para cima, contraindo o glúteo.','Volte devagar, sem arquear a lombar.']},
 burpee:{sc:'',w:[],A:{p:[98,120],t:-46,f:[106,148],toe:[118,150],h:[128,147]},C:{p:[94,110],t:-34,f:[52,124],toe:[48,134],h:[126,148]},B:{p:[86,121],t:-26,f:[28,141],toe:[33,150],h:[124,148]},
  c:['Agache e apoie as mãos no chão.','Jogue as pernas para trás até a posição de prancha.','Volte as pernas, levante e dê um pequeno salto.']},
 climber:{sc:'mat',w:[],A:{p:[88,118],t:-25,f:[98,142],toe:[107,149],f2:[30,142],toe2:[35,150],h:[124,148],lb:-1,lb2:-1},C:{p:[88,117],t:-24,f:[34,139],toe:[37,149],f2:[34,139],toe2:[37,149],h:[124,148],lb:-1,lb2:-1},B:{p:[88,118],t:-25,f:[30,142],toe:[35,150],f2:[98,142],toe2:[107,149],h:[124,148],lb:-1,lb2:-1},
  c:['Posição de prancha alta, mãos abaixo dos ombros.','Leve um joelho em direção ao peito, depois troque de perna.','Mantenha o quadril baixo e o ritmo rápido.']},
 tread:{sc:'tread',w:[],A:{p:[100,87],t:-87,f:[118,146],toe:[128,147],f2:[82,144],toe2:[92,148],ua:118,fa:98,ua2:66,fa2:-14},C:{p:[100,85],t:-88,f:[100,145],toe:[111,147],f2:[96,134],toe2:[104,141],ua:92,fa:50,ua2:92,fa2:50},B:{p:[100,87],t:-87,f:[82,144],toe:[92,148],f2:[118,146],toe2:[128,147],ua:66,fa:-14,ua2:118,fa2:98},
  c:['Comece devagar e aumente a velocidade aos poucos.','Passos naturais, postura ereta, sem segurar no painel.','Para mais intensidade, use inclinação.']},
 bike:{sc:'bike',w:[],A:{p:[92,102],t:-66,f:[118,136],f2:[100,132],h:[140,86]},B:{p:[92,102],t:-66,f:[100,132],f2:[118,136],h:[140,86]},
  c:['Ajuste o banco: joelho quase estendido embaixo.','Pedale em ritmo constante, tronco estável.','Varie a carga para fazer intervalos.']},
 bridge:{sc:'mat',w:[],A:{p:[100,139],t:180,f:[132,147],h:[98,145]},B:{p:[100,121],t:161,f:[132,147],h:[98,145]},
  c:['Deitado de costas, joelhos flexionados, pés no chão.','Suba o quadril até alinhar com joelhos e ombros.','Contraia o glúteo no topo e desça devagar.']}
});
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
 'Puxada triângulo':['pulldown','Pulley alto com triângulo'],
 'Agachamento peso corporal':['airsquat','Peso corporal'],
 'Remada curvada com halteres':['rowdb','Halteres'],
 'Agachamento sumô':['sumo','Halter (ou peso corporal)'],
 'Cadeira abdutora':['abd','Cadeira abdutora'],
 'Polichinelo':['jack','Peso corporal'],
 'Coice na polia':['kick','Polia baixa com tornozeleira'],
 'Burpee':['burpee','Peso corporal'],
 'Escalador':['climber','Peso corporal'],
 'Esteira':['tread','Esteira'],
 'Bicicleta ergométrica':['bike','Bicicleta ergométrica'],
 'Elevação pélvica no chão':['bridge','Colchonete']
};
/* --- interpolação + desenho --- */
function lerp(a,b,e){if(Array.isArray(a))return a.map((v,i)=>v+(b[i]-v)*e);if(typeof a==='number')return a+(b-a)*e;return a}
function mix(A,B,e){const o={};for(const k in A)o[k]=k in B?lerp(A[k],B[k],e):A[k];return o}
const pm=(m,e)=>m.C?(e<.5?mix(m.A,m.C,e*2):mix(m.C,m.B,(e-.5)*2)):mix(m.A,m.B,e);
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
 if(m.cab)o+=`<path class="cb" d="M${200-m.cab[0]} ${m.cab[1]}L${P2(WR)}M${m.cab[0]} ${m.cab[1]}L${P2(WL)}"/>`;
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

/* ---------- Estilo 2: corpo com volume + músculo destacado ---------- */
const MU={squat:[['quads','glutes'],['hams','lowback']],bench:[['chest'],['delt','tri']],pulldown:[['lats'],['bi','delt']]};
const P1=p=>p[0].toFixed(1)+','+p[1].toFixed(1);
const lerpP=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function nrm(A,B){const a=Math.atan2(B[1]-A[1],B[0]-A[0]);return[-Math.sin(a),Math.cos(a)]}
function limb(A,B,w1,w2,cls){const n=nrm(A,B),p1=ad(A,[n[0]*w1,n[1]*w1]),p2=ad(B,[n[0]*w2,n[1]*w2]),p3=ad(B,[-n[0]*w2,-n[1]*w2]),p4=ad(A,[-n[0]*w1,-n[1]*w1]);
 return`<path class="${cls}" d="M${P1(p1)}L${P1(p2)}L${P1(p3)}L${P1(p4)}Z"/><circle class="${cls}" cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="${w1}"/><circle class="${cls}" cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="${w2}"/>`}
function belly(A,B,w1,w2,side,t0,t1,cls){const n=nrm(A,B),sx=n[0]*side,sy=n[1]*side,q1=lerpP(A,B,t0),q2=lerpP(A,B,t1),wa=w1+(w2-w1)*t0,wb=w1+(w2-w1)*t1,mid=lerpP(A,B,(t0+t1)/2),wm=(wa+wb)/2*1.3;
 return`<path class="${cls}" d="M${P1(q1)}L${P1([q1[0]+sx*wa*.92,q1[1]+sy*wa*.92])}Q${P1([mid[0]+sx*wm,mid[1]+sy*wm])} ${P1([q2[0]+sx*wb*.92,q2[1]+sy*wb*.92])}L${P1(q2)}Z"/>`}
function torso(P,N,cls){const n=nrm(P,N),pt=(t,w)=>{const q=lerpP(P,N,t);return[q[0]+n[0]*w,q[1]+n[1]*w]};
 const F=[pt(0,8),pt(.45,8.5),pt(.78,11),pt(1,7)],Bk=[pt(1,-7),pt(.78,-10),pt(.45,-8),pt(0,-8.5)];
 return`<path class="${cls}" d="M${P1(F[0])}C${P1(F[1])} ${P1(F[2])} ${P1(F[3])}L${P1(Bk[0])}C${P1(Bk[1])} ${P1(Bk[2])} ${P1(Bk[3])}Z"/>`}
const WT2={
 bar:p=>`<circle class="pl" cx="${p[0]}" cy="${p[1]}" r="13"/><circle class="pl2" cx="${p[0]}" cy="${p[1]}" r="9"/><circle class="plh" cx="${p[0]}" cy="${p[1]}" r="2.6"/>`,
 db:p=>`<rect class="pl" x="${p[0]-9}" y="${p[1]-5}" width="18" height="10" rx="3"/><rect class="plh" x="${p[0]-3}" y="${p[1]-2}" width="6" height="4"/>`,
 dot:p=>`<rect class="h2" x="${p[0]-3}" y="${p[1]-3}" width="6" height="6" rx="1.5"/>`,
 pad:p=>`<circle class="pl" cx="${p[0]}" cy="${p[1]}" r="6.5"/>`,
 plate:p=>`<path class="pll" d="M${p[0]-14} ${p[1]-16}L${p[0]+8} ${p[1]+6}"/>`};
const SC2={
 bench:`<rect class="e2" x="74" y="114" width="96" height="8" rx="4"/><rect class="e3" x="78" y="122" width="88" height="3"/><path class="e2l" d="M84 125V150M160 125V150M78 150H92M152 150H168M70 125V56"/><path class="e2l" d="M70 66h7M70 92h7"/>`,
 squat:`<path class="e2l" d="M70 150V14M70 40h8M70 62h8M60 150h20"/>`,
 pulldown:`<rect class="e2" x="70" y="117" width="48" height="8" rx="4"/><rect class="e2" x="114" y="99" width="12" height="9" rx="4"/><path class="e2l" d="M94 125V150M84 150h20M120 108V125M100 4H176M176 4V150M168 150h16"/><circle class="e2" cx="100" cy="5" r="4.5"/><rect class="e3" x="168" y="70" width="16" height="44" rx="2"/>`};
function figure2(m,id,e){const s=mix(m.A,m.B,e),J={};
 J.P=s.p;J.N=ad(J.P,dir(s.t,L.T));J.H=ad(J.N,dir(s.t,13));
 if(s.h||s.hr){const T=s.h||ad(J.N,s.hr);[J.E,J.W]=ik(J.N,T,L.UA,L.FA,s.ab??1)}else{J.E=ad(J.N,dir(s.ua,L.UA));J.W=ad(J.E,dir(s.fa,L.FA))}
 if(s.f)[J.K,J.A]=ik(J.P,s.f,L.TH,L.SH,s.lb??-1);else{J.K=ad(J.P,dir(s.th,L.TH));J.A=ad(J.K,dir(s.sh,L.SH))}
 const toe=(K,A)=>s.toe?s.toe:s.tr?ad(A,s.tr):A[1]>=143?[A[0]+12,149]:ad(A,dir(ang(K,A)-90,11));
 const mu=MU[id]||[[],[]],hi=k=>mu[0].includes(k)?'m1':mu[1].includes(k)?'m2':null;
 const leg=(P,K,A,c)=>{let o=limb(P,K,7.5,5.2,c)+limb(K,A,5,3.4,c)+`<path class="${c}" d="M${P1([A[0]-2,A[1]-2])}L${P1(toe(K,A))}" stroke-width="5" stroke-linecap="round" fill="none" style="stroke:currentColor"/>`;
  if(c==='sk'){const q=hi('quads'),h=hi('hams'),cv=hi('calves');if(q)o+=belly(P,K,7.5,5.2,-1,.12,.9,q);if(h)o+=belly(P,K,7.5,5.2,1,.12,.85,h);if(cv)o+=belly(K,A,5,3.4,1,.1,.6,cv)}return o};
 const arm=(N,E,W,c)=>{let o=limb(N,E,4.6,3.6,c)+limb(E,W,3.6,2.6,c)+`<circle class="${c}" cx="${W[0].toFixed(1)}" cy="${W[1].toFixed(1)}" r="3.4"/>`;
  if(c==='sk'){const b=hi('bi'),t=hi('tri');if(b)o+=belly(N,E,4.6,3.6,-1,.15,.85,b);if(t)o+=belly(N,E,4.6,3.6,1,.12,.85,t);const d=hi('delt');if(d)o+=`<circle class="${d}" cx="${N[0].toFixed(1)}" cy="${N[1].toFixed(1)}" r="5.6"/>`}return o};
 let o=(SC2[m.sc]??SC[m.sc])||'';
 if(m.cab)o+=`<path class="cb2" d="M${m.cab[0]} ${m.cab[1]}L${P2(J.W)}"/>`;
 const off=[-2.5,-1.5],fo=p=>ad(p,off);
 if(s.f2){const[K2,A2]=ik(J.P,s.f2,L.TH,L.SH,s.lb2??-1);o+=leg(J.P,K2,A2,'sk2')}else o+=leg(fo(J.P),fo(J.K),fo(J.A),'sk2');
 o+=arm(fo(J.N),fo(J.E),fo(J.W),'sk2');
 o+=torso(J.P,J.N,'sk');
 const n=nrm(J.P,J.N);
 const tz=(side,t0,t1,k)=>{const c=hi(k);if(!c)return'';const q1=lerpP(J.P,J.N,t0),q2=lerpP(J.P,J.N,t1),mid=lerpP(J.P,J.N,(t0+t1)/2),w=side*9.5,wm=side*12;
  return`<path class="${c}" d="M${P1([q1[0]+n[0]*side*2,q1[1]+n[1]*side*2])}L${P1([q1[0]+n[0]*w*.85,q1[1]+n[1]*w*.85])}Q${P1([mid[0]+n[0]*wm,mid[1]+n[1]*wm])} ${P1([q2[0]+n[0]*w*.8,q2[1]+n[1]*w*.8])}L${P1([q2[0]+n[0]*side*2,q2[1]+n[1]*side*2])}Z"/>`};
 o+=tz(1,.58,.92,'chest')+tz(1,.12,.5,'abs')+tz(-1,.38,.86,'lats')+tz(-1,.05,.36,'lowback');
 const g=hi('glutes');if(g){const c=ad(J.P,[-n[0]*5.5,-n[1]*5.5]);o+=`<circle class="${g}" cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="6.8"/>`}
 o+=leg(J.P,J.K,J.A,'sk');
 const nk=lerpP(J.N,J.H,.45);o+=limb(J.N,nk,3.6,3.4,'sk')+`<circle class="sk" cx="${J.H[0].toFixed(1)}" cy="${J.H[1].toFixed(1)}" r="8.6"/>`;
 o+=arm(J.N,J.E,J.W,'sk');
 if(m.w[0])o+=(WT2[m.w[0]]||wt[m.w[0]])(J[m.w[1]].map(v=>+v.toFixed(1)));
 return o}
function frame2(id,e){const m=M[id];if(!m)return'';if(m.v==='front')return frame(id,e);return'<path class="gr" d="M8 150H192"/>'+figure2(m,id,e)}
const MUN={chest:'Peito',delt:'Ombros',tri:'Tríceps',bi:'Bíceps',lats:'Dorsais',traps:'Trapézio',abs:'Abdômen',quads:'Quadríceps',glutes:'Glúteos',hams:'Posteriores da coxa',calves:'Panturrilhas',lowback:'Lombar',forearm:'Antebraço'};
function bodyMap(id){const mu=MU[id]||[[],[]],c=k=>mu[0].includes(k)?'m1':mu[1].includes(k)?'m2':'bm';
 const fig=(x,front)=>{const e=(cx,cy,rx,ry,k,r=0)=>`<ellipse class="${k?c(k):'bb'}" cx="${x+cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x+cx} ${cy})"/>`;
  let o=`<circle class="bb" cx="${x}" cy="10" r="7"/>`+e(0,38,15,20,null)+e(-6,76,7,20,null,4)+e(6,76,7,20,null,-4)+e(-6,110,5,15,null,2)+e(6,110,5,15,null,-2)+e(-21,40,4.5,13,null,10)+e(21,40,4.5,13,null,-10)+e(-24,64,3.5,11,null,8)+e(24,64,3.5,11,null,-8);
  if(front)o+=e(-6,30,6.5,5,'chest')+e(6,30,6.5,5,'chest')+e(0,47,5,9,'abs')+e(-15,23,5,4.5,'delt')+e(15,23,5,4.5,'delt')+e(-21,40,3.4,8,'bi',10)+e(21,40,3.4,8,'bi',-10)+e(-6,74,5.5,14,'quads',4)+e(6,74,5.5,14,'quads',-4);
  else o+=e(0,23,9,4,'traps')+e(-7,38,5.5,10,'lats',-8)+e(7,38,5.5,10,'lats',8)+e(0,52,6,4,'lowback')+e(-15,23,5,4.5,'delt')+e(15,23,5,4.5,'delt')+e(-21,40,3.4,8,'tri',10)+e(21,40,3.4,8,'tri',-10)+e(-6,62,6,6,'glutes')+e(6,62,6,6,'glutes')+e(-6,80,5,11,'hams',4)+e(6,80,5,11,'hams',-4)+e(-6,108,3.8,9,'calves',2)+e(6,108,3.8,9,'calves',-2);
  return o};
 return`<svg class="bmap" viewBox="0 0 140 130" role="img" aria-label="Músculos: ${[...mu[0],...mu[1]].map(k=>MUN[k]).join(', ')}">${fig(35,true)}${fig(105,false)}<text x="35" y="128" text-anchor="middle" class="bt">frente</text><text x="105" y="128" text-anchor="middle" class="bt">costas</text></svg>`}

/* ---------- Estilo 3: personagem ilustrado ---------- */
const CH={f:{skin:'#b9785a',skin2:'#9c6247',hair:'#2a1d17',top:'#ff5a33',top2:'#d9441f',leg:'#2b2f35',leg2:'#1c1f24',shoe:'#f4f1ea',sole:'#ff5a33',sock:null},
          m:{skin:'#e2b48f',skin2:'#c79673',hair:'#3b2a20',top:'#2f4a6b',top2:'#253a55',leg:'#1f2329',leg2:'#15181c',shoe:'#1f2329',sole:'#f4f1ea',sock:'#f4f1ea'}};
const TONES=[{skin:'#ecc4a1',skin2:'#d2a886'},{skin:'#c68a63',skin2:'#a8714f'},{skin:'#8a5639',skin2:'#6f432b'}];
let CUR=null;
const SC3={
 bench:`<rect x="74" y="113" width="96" height="9" rx="4.5" fill="#2b2f35"/><path d="M84 122V150M160 122V150M78 150H92M152 150H168M70 122V54M70 64h7M70 90h7" stroke="#55606e" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
 incline:`<path d="M126 118L120 112L76 80L72 86L116 120Z" fill="#2b2f35"/><rect x="114" y="113" width="28" height="8" rx="4" fill="#2b2f35"/><path d="M134 121V150M100 104V150M126 150h16M92 150h16" stroke="#55606e" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
 cross:`<path d="M16 150V0M184 150V0" stroke="#55606e" stroke-width="3.5"/><circle cx="22" cy="8" r="4" fill="#55606e"/><circle cx="178" cy="8" r="4" fill="#55606e"/>`,
 flyb:`<path d="M92 118V150M108 118V150" stroke="#55606e" stroke-width="3.5"/>`,
 lyingR:`<rect x="70" y="115" width="96" height="8" rx="4" fill="#2b2f35"/><path d="M80 123V150M156 123V150" stroke="#55606e" stroke-width="3.5" stroke-linecap="round"/>`,
 pulldown:`<rect x="70" y="117" width="48" height="8" rx="4" fill="#2b2f35"/><rect x="113" y="98" width="13" height="9" rx="4.5" fill="#2b2f35"/><path d="M94 125V150M84 150h20M120 107V125M100 4H176M176 4V150M168 150h16" stroke="#55606e" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="100" cy="5" r="4.5" fill="#55606e"/><rect x="168" y="70" width="16" height="44" rx="2" fill="#3e4652"/>`};
function torsoPart(P,N,t0,t1,fill,grow=0){const n=nrm(P,N),W=t=>t<.45?8+(.5*t/.45):t<.78?8.5+2.5*(t-.45)/.33:11-4*(t-.78)/.22;
 const pts=[],k=6;for(let i=0;i<=k;i++){const t=t0+(t1-t0)*i/k,q=lerpP(P,N,t),w=W(t)+grow;pts.push([q[0]+n[0]*w,q[1]+n[1]*w])}
 for(let i=k;i>=0;i--){const t=t0+(t1-t0)*i/k,q=lerpP(P,N,t),w=W(t)*(t<.45?1.06:.92)+grow;pts.push([q[0]-n[0]*w,q[1]-n[1]*w])}
 return`<path fill="${fill}" d="M${pts.map(P1).join('L')}Z"/>`}
function limbF(A,B,w1,w2,fill){const n=nrm(A,B),p1=ad(A,[n[0]*w1,n[1]*w1]),p2=ad(B,[n[0]*w2,n[1]*w2]),p3=ad(B,[-n[0]*w2,-n[1]*w2]),p4=ad(A,[-n[0]*w1,-n[1]*w1]);
 return`<path fill="${fill}" d="M${P1(p1)}L${P1(p2)}L${P1(p3)}L${P1(p4)}Z"/><circle fill="${fill}" cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="${w1}"/><circle fill="${fill}" cx="${B[0].toFixed(1)}" cy="${B[1].toFixed(1)}" r="${w2}"/>`}
function bellyF(A,B,w1,w2,side,t0,t1,fill,k=1.3){return belly(A,B,w1,w2,side,t0,t1,'x').replace('class="x"',`fill="${fill}"`).replace(/Q([\d.-]+),([\d.-]+)/,(m,x,y)=>{const mid=lerpP(A,B,(t0+t1)/2);return'Q'+(mid[0]+(x-mid[0])*k/1.3).toFixed(1)+','+(mid[1]+(y-mid[1])*k/1.3).toFixed(1)})}
function figure3(m,id,e,g){const C=CUR||CH[g]||CH.f,s=pm(m,e),J={};
 J.P=s.p;J.N=ad(J.P,dir(s.t,L.T));J.H=ad(J.N,dir(s.t,13));
 if(s.h||s.hr){const T=s.h||ad(J.N,s.hr);[J.E,J.W]=ik(J.N,T,L.UA,L.FA,s.ab??1)}else{J.E=ad(J.N,dir(s.ua,L.UA));J.W=ad(J.E,dir(s.fa,L.FA))}
 if(s.f)[J.K,J.A]=ik(J.P,s.f,L.TH,L.SH,s.lb??-1);else{J.K=ad(J.P,dir(s.th,L.TH));J.A=ad(J.K,dir(s.sh,L.SH))}
 const toe=(K,A,far)=>far&&s.f2?(s.toe2||(A[1]>=143?[A[0]+12,148]:ad(A,dir(ang(K,A)-90,11)))):s.toe?s.toe:s.tr?ad(A,s.tr):A[1]>=143?[A[0]+12,148]:ad(A,dir(ang(K,A)-90,11));
 const shoe=(K,A,dark)=>{const T=toe(K,A,dark),a=ang(A,T),n=[-Math.sin(a*R),Math.cos(a*R)],h=ad(A,[-Math.cos(a*R)*3,-Math.sin(a*R)*3]),t2=ad(T,[Math.cos(a*R)*2,Math.sin(a*R)*2]);
  const top=[ad(h,[-n[0]*4,-n[1]*4]),ad(t2,[-n[0]*2,-n[1]*2])],bot=[ad(t2,[n[0]*2.6,n[1]*2.6]),ad(h,[n[0]*2.6,n[1]*2.6])];
  return`<path fill="${dark?'#bdb8ae':C.shoe}" d="M${P1(h)}L${P1(top[0])}Q${P1(ad(lerpP(h,t2,.5),[-n[0]*4.5,-n[1]*4.5]))} ${P1(top[1])}Q${P1(ad(t2,[n[0]*1.5,n[1]*1.5]))} ${P1(bot[0])}L${P1(bot[1])}Z"/><path stroke="${C.sole}" stroke-width="1.8" stroke-linecap="round" d="M${P1(bot[1])}L${P1(bot[0])}"/>`};
 const leg=(P,K,A,far)=>{const L1=far?C.leg2:C.leg,sk=far?C.skin2:C.skin;let o='';
  if(g==='m'){o+=limbF(K,A,4.6,3.2,sk)+bellyF(K,A,4.6,3.2,1,.1,.55,sk,1.5);if(C.sock)o+=limbF(lerpP(K,A,.8),A,3.4,3.2,far?'#d6d2ca':C.sock);o+=limbF(P,K,8,5.4,sk)+bellyF(P,K,8,5.4,-1,.15,.85,sk,1.2);o+=limbF(P,lerpP(P,K,.62),8.6,7,L1)}
  else{o+=limbF(K,A,4.8,3.2,L1)+bellyF(K,A,4.8,3.2,1,.1,.55,L1,1.5)+limbF(P,K,8,5.2,L1)+bellyF(P,K,8,5.2,-1,.15,.85,L1,1.2)+bellyF(P,K,8,5.2,1,.05,.5,L1,1.1)}
  return o+shoe(K,A,far)};
 const arm=(N,E,W,far)=>{const sk=far?C.skin2:C.skin;let o=limbF(E,W,3.6,2.5,sk)+limbF(N,E,4.6,3.6,sk)+bellyF(N,E,4.6,3.6,-1,.2,.8,sk,1.25)+`<circle fill="${sk}" cx="${W[0].toFixed(1)}" cy="${W[1].toFixed(1)}" r="3.4"/>`;
  if(g==='m')o+=limbF(N,lerpP(N,E,.45),5.6,4.8,far?C.top2:C.top);else o+=`<circle fill="${sk}" cx="${N[0].toFixed(1)}" cy="${N[1].toFixed(1)}" r="5"/>`;return o};
 let o=(SC3[m.sc]??SC2[m.sc]??SC[m.sc])||'';
 if(m.cab)o+=`<path stroke="#7d8692" stroke-width="1.3" d="M${m.cab[0]} ${m.cab[1]}L${P2(J.W)}"/>`;
 const off=[-2.5,-1.5],fo=p=>ad(p,off);
 if(s.f2){const[K2,A2]=ik(J.P,s.f2,L.TH,L.SH,s.lb2??-1);o+=leg(J.P,K2,A2,true)}else o+=leg(fo(J.P),fo(J.K),fo(J.A),true);
 if(s.ua2!=null){const E2=ad(J.N,dir(s.ua2,L.UA)),W2=ad(E2,dir(s.fa2,L.FA));o+=arm(fo(J.N),fo(E2),fo(W2),true)}
 o+=arm(fo(J.N),fo(J.E),fo(J.W),true);
 // tronco
 if(g==='m'){o+=torsoPart(J.P,J.N,0,1,C.top,.6)+torsoPart(J.P,J.N,0,.14,C.leg,.9)}
 else{o+=torsoPart(J.P,J.N,0,1,C.skin)+torsoPart(J.P,J.N,.55,.97,C.top,.4)+torsoPart(J.P,J.N,0,.2,C.leg,.6)}
 o+=leg(J.P,J.K,J.A,false);
 const WTD=()=>{const p=J[m.w[1]].map(v=>+v.toFixed(1));return m.w[0]==='bar'?`<circle fill="#2b2f35" cx="${p[0]}" cy="${p[1]}" r="13"/><circle fill="none" stroke="#55606e" stroke-width="1.4" cx="${p[0]}" cy="${p[1]}" r="9"/><circle fill="#c9ccd1" cx="${p[0]}" cy="${p[1]}" r="2.6"/>`:m.w[0]==='db'?`<rect fill="#2b2f35" x="${p[0]-9}" y="${p[1]-5}" width="18" height="10" rx="3"/>`:m.w[0]==='dot'?`<rect fill="#55606e" x="${p[0]-3}" y="${p[1]-3}" width="6" height="6" rx="1.5"/>`:(WT2[m.w[0]]||wt[m.w[0]])(p)};
 if(m.w[0]&&m.wb)o+=WTD();
 // pescoço e cabeça
 const u=dir(s.t,1),n=nrm(J.P,J.N),H=J.H;o+=limbF(J.N,lerpP(J.N,H,.5),3.4,3.2,C.skin);
 const hb=ad(H,[-n[0]*1.8+u[0]*1.2,-n[1]*1.8+u[1]*1.2]);
 if(g==='f'){const pt=ad(H,[-n[0]*10+u[0]*2,-n[1]*10+u[1]*2]),aa=Math.atan2(-n[1],-n[0])/R+15;o+=`<ellipse fill="${C.hair}" cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" rx="7" ry="3.4" transform="rotate(${aa.toFixed(0)} ${pt[0].toFixed(1)} ${pt[1].toFixed(1)})"/>`}
 o+=`<circle fill="${C.hair}" cx="${hb[0].toFixed(1)}" cy="${hb[1].toFixed(1)}" r="9.3"/>`;
 const fc=ad(H,[n[0]*1.6-u[0]*.6,n[1]*1.6-u[1]*.6]);o+=`<circle fill="${C.skin}" cx="${fc[0].toFixed(1)}" cy="${fc[1].toFixed(1)}" r="8"/>`;
 const ear=ad(H,[-n[0]*1.2-u[0]*.5,-n[1]*1.2-u[1]*.5]);o+=`<circle fill="${C.skin2}" cx="${ear[0].toFixed(1)}" cy="${ear[1].toFixed(1)}" r="1.8"/>`;
 const eye=ad(H,[n[0]*6+u[0]*1.6,n[1]*6+u[1]*1.6]);o+=`<circle fill="#1d1612" cx="${eye[0].toFixed(1)}" cy="${eye[1].toFixed(1)}" r="1"/>`;
 if(g==='f'){const tie=ad(H,[-n[0]*8.2+u[0]*2.2,-n[1]*8.2+u[1]*2.2]);o+=`<circle fill="${C.top}" cx="${tie[0].toFixed(1)}" cy="${tie[1].toFixed(1)}" r="1.8"/>`}
 o+=arm(J.N,J.E,J.W,false);
 if(m.w[0]&&!m.wb)o+=WTD();
 return o}

function front3(m,e,g){const C=CUR||CH[g]||CH.f,s=pm(m,e),x=s.p[0],y=s.p[1],bk=s.bo?.55:1,N=[x,y-L.T*bk],sy=s.sy||0,mir=a=>180-a;
 const SR=[x+13,N[1]+4+sy],SL=[x-13,N[1]+4+sy];
 const as=s.as??1,ER=ad(SR,dir(s.ua,L.UA*as)),WR=ad(ER,dir(s.fa,L.FA*as)),EL=ad(SL,dir(mir(s.ua),L.UA*as)),WL=ad(EL,dir(mir(s.fa),L.FA*as));
 let o=(s.top?`<rect fill="#2b2f35" x="${x-16}" y="${N[1]-20}" width="32" height="${y-N[1]+46}" rx="8"/><rect fill="#3e4652" x="${x-16}" y="${y+26}" width="32" height="6"/>`:'')+((SC3[m.sc]??SC2[m.sc]??SC[m.sc])||'');
 if(m.cab)o+=`<path stroke="#7d8692" stroke-width="1.3" d="M${200-m.cab[0]} ${m.cab[1]}L${P2(WR)}M${m.cab[0]} ${m.cab[1]}L${P2(WL)}"/>`;
 const arm=(S,E,W)=>{let a=limbF(E,W,3.5,2.5,C.skin)+limbF(S,E,4.6,3.6,C.skin)+`<circle fill="${C.skin}" cx="${W[0].toFixed(1)}" cy="${W[1].toFixed(1)}" r="3.4"/>`;if(g==='m')a+=limbF(S,lerpP(S,E,.45),5.6,4.8,C.top);return a};
 const P=a=>a.map(P1).join('L');
 if(s.ly){o+=`<rect fill="#2b2f35" x="${x-22}" y="${N[1]+8}" width="44" height="9" rx="4"/>`;
  const hy=N[1]-6;o+=`<circle fill="${C.hair}" cx="${x}" cy="${hy-1.5}" r="9.3"/><circle fill="${C.skin}" cx="${x}" cy="${hy+.6}" r="8"/>`;
  o+=`<path fill="${C.top}" d="M${x-15} ${N[1]+2}Q${x} ${N[1]-4} ${x+15} ${N[1]+2}L${x+14} ${N[1]+9}L${x-14} ${N[1]+9}Z"/>`;
  o+=arm(SR,ER,WR)+arm(SL,EL,WL)}
 else{
  for(const sd of[-1,1]){const H=[x+sd*6,y+2],K=[x+sd*(s.kx??(s.bo?8.5:7)),y+(s.ky??(s.bo?27:31))],A=[x+sd*(s.ax??8),145];
   if(g==='m'){o+=limbF(K,A,4.8,3.4,C.skin)+limbF(H,K,7.4,5.4,C.skin)+limbF(H,lerpP(H,K,.6),8,7,C.leg);if(C.sock)o+=limbF(lerpP(K,A,.8),A,3.6,3.4,C.sock)}
   else o+=limbF(K,A,4.8,3.3,C.leg)+limbF(H,K,7.4,5.2,C.leg);
   o+=`<ellipse fill="${C.shoe}" cx="${A[0]+sd*2}" cy="147" rx="5.5" ry="3.2"/><path stroke="${C.sole}" stroke-width="1.6" d="M${A[0]+sd*2-5} 149.5h10"/>`}
  const T=[[x-9,y+3],[x-8.5,y-16*bk],[x-12,y-32*bk],[x-13,N[1]+3+sy*.5],[x+13,N[1]+3+sy*.5],[x+12,y-32*bk],[x+8.5,y-16*bk],[x+9,y+3]];
  o+=`<path fill="${g==='m'?C.top:C.skin}" d="M${P(T)}Z"/>`;
  if(g==='f')o+=`<path fill="${C.top}" d="M${x-12} ${y-31*bk}L${x-13.2} ${N[1]+3+sy*.5}L${x+13.2} ${N[1]+3+sy*.5}L${x+12} ${y-31*bk}Q${x} ${y-27*bk} ${x-12} ${y-31*bk}Z"/>`;
  o+=`<path fill="${C.leg}" d="M${x-9.6} ${y+4}L${x-9} ${y-4}L${x+9} ${y-4}L${x+9.6} ${y+4}Z"/>`;
  o+=limbF([x,N[1]+2],[x,N[1]-6],3.6,3.4,C.skin);
  const hy=N[1]-(s.bo?3:12);if(g==='f'&&!s.bo)o+=`<ellipse fill="${C.hair}" cx="${x}" cy="${hy-9}" rx="4" ry="3"/>`;
  o+=`<circle fill="${C.hair}" cx="${x}" cy="${hy-1.6}" r="9.4"/><circle fill="${C.skin}" cx="${x}" cy="${hy+1}" r="8"/><circle fill="#1d1612" cx="${x-3}" cy="${hy+1}" r="1"/><circle fill="#1d1612" cx="${x+3}" cy="${hy+1}" r="1"/>`;
  o+=arm(SR,ER,WR)+arm(SL,EL,WL)}
 if(s.top)o+=`<g><rect x="6" y="-6" width="78" height="16" rx="8" fill="#14161a"/><text x="45" y="5.5" text-anchor="middle" font-family="Barlow,Arial,sans-serif" font-weight="700" font-size="9" fill="#fff">VISTA DE CIMA</text></g>`;
 if(m.w[0]==='db')for(const W of[WR,WL])o+=`<rect fill="#2b2f35" x="${(W[0]-5).toFixed(1)}" y="${(W[1]-8).toFixed(1)}" width="10" height="16" rx="3"/>`;
 else if(m.w[0])for(const W of[WR,WL])o+=`<rect fill="#55606e" x="${(W[0]-3).toFixed(1)}" y="${(W[1]-3).toFixed(1)}" width="6" height="6" rx="1.5"/>`;
 return o}
function frame3(id,e,g='f',sk){const m=M[id];if(!m)return'';CUR=sk!=null&&TONES[sk]?{...(CH[g]||CH.f),...TONES[sk]}:null;if(m.v==='front')return(m.top?'':'<path d="M8 150H192" stroke="#d9d2c6" stroke-width="2"/>')+front3(m,e,g);return'<path d="M8 150H192" stroke="#d9d2c6" stroke-width="2"/>'+figure3(m,id,e,g)}
const DECO='<rect y="-12" width="200" height="172" fill="#efe9df"/><path d="M-10 34C40 -6 90 64 210 14" stroke="#fff" stroke-width="2.2" fill="none"/><path d="M-10 108C60 72 120 150 210 96" stroke="#fff" stroke-width="2.2" fill="none"/><path d="M152 16c18-6 34 6 30 22c-4 14-24 18-34 8c-8-9-6-26 4-30z" fill="#e6ddcf"/><circle cx="28" cy="20" r="8" fill="none" stroke="#fff" stroke-width="2"/>';
G.MOVES={M,EX,frame,frame2,frame3,DECO,bodyMap,MU,MUN,ease,info:n=>{const x=EX[n];return x?{id:x[0],eq:x[1],cues:M[x[0]].c,front:M[x[0]].v==='front'&&!M[x[0]].top,top:!!M[x[0]].top}:null}};
})(typeof window!=='undefined'?window:globalThis);
