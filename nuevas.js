/* ========================= RELOJ DE LOS RUMBOS (de la calculadora completa, sección 10.6) ========================= */
const RUMBOS=[{r:"Mictlampa",d:"norte",tramo:"ocaso → medianoche",s:[1,5,9,13,17],c:"#3b4245"},
 {r:"Huitztlampa",d:"sur",tramo:"medianoche → alba",s:[3,7,11,15,19],c:"#3f6c8f"},
 {r:"Tlapcopa",d:"oriente",tramo:"alba → mediodía",s:[0,4,8,12,16],c:"#b3392b"},
 {r:"Cihuatlampa",d:"poniente",tramo:"mediodía → ocaso",s:[2,6,10,14,18],c:"#c9b98f"}];
const LUGARES=[["Teotihuacan",19.6925,-98.8438],["Tenochtitlan",19.4326,-99.1332],["Cholula",19.0633,-98.3064],["Tula",20.0640,-99.3407],["Xochicalco",18.8040,-99.2960],["Monte Albán",17.0436,-96.7676],["Chichén Itzá",20.6843,-88.5678],["Mérida (T'Hó)",20.9674,-89.5926]];
const diaD=J=>dia(J).D;
function declinacion(J){const n=J-2451545,L=280.460+0.9856474*n,g=(357.528+0.9856003*n)*Math.PI/180;
 const lam=(L+1.915*Math.sin(g)+0.020*Math.sin(2*g))*Math.PI/180,eps=(23.439-0.0000004*n)*Math.PI/180;
 return Math.asin(Math.sin(eps)*Math.sin(lam));}
function bordes(J,lat){const p=lat*Math.PI/180,x=-Math.tan(p)*Math.tan(declinacion(J));
 const h=Math.acos(Math.max(-1,Math.min(1,x)))*12/Math.PI;return {alba:12-h,ocaso:12+h};}
/* Corte del día: a medianoche (Sahagún, para el centro; es lo que usa toda la cuenta) o al ocaso (propuesta para Yucatán).
   Las horas del reloj tienen el mismo nombre en los dos casos; sólo cambia de qué día son las horas de la noche y desde dónde se numeran. */
const CORTE={v:"medianoche"};try{const c=localStorage.getItem("cuentaCorte");if(c==="ocaso")CORTE.v="ocaso";}catch(e){}
const ocasoM=()=>CORTE.v==="ocaso";
const ORDENQ=()=>ocasoM()?[0,1,2,3]:[1,2,3,0];
function tramos4(alba,ocaso){return ocasoM()?{0:[ocaso-24,0],1:[0,alba],2:[alba,12],3:[12,ocaso]}:{1:[0,alba],2:[alba,12],3:[12,ocaso],0:[ocaso,24]};}
function horaReloj(J,t,lat){const {alba,ocaso}=bordes(J,lat),T=tramos4(alba,ocaso);let D=diaD(J),tt=t;
 if(ocasoM()&&t>=ocaso){D=diaD(J+1);tt=t-24;}
 let q=0;for(const k of [0,1,2,3]){const [a,b]=T[k];if(tt>=a&&tt<b){q=k;break;}}
 const [a,b]=T[q],sub=Math.min(4,Math.max(0,Math.floor((tt-a)/((b-a)/5)))),i=ORDENQ().indexOf(q)*5+sub,s=RUMBOS[q].s[sub];
 const iO=(q*5+sub);// número de hora contado desde el ocaso de la víspera
 const DO=t>=ocaso?diaD(J+1):diaD(J);// el día al que pertenece la hora contada desde el ocaso
 return {D,i,q,s,num:mod(20*DO+iO+3,13)+1,alba,ocaso,tt};}
function segmentos(J,lat){const {alba,ocaso}=bordes(J,lat),T=tramos4(alba,ocaso),seg=[];
 ORDENQ().forEach((q,pos)=>{const [a,b]=T[q];for(let k=0;k<5;k++)seg.push({q,i:pos*5+k,s:RUMBOS[q].s[k],a:a+(b-a)*k/5,b:a+(b-a)*(k+1)/5});});return seg;}
function pol(cx,cy,r,a){const g=(a-90)*Math.PI/180;return [cx+r*Math.cos(g),cy+r*Math.sin(g)];}
function sector(cx,cy,r1,r2,a1,a2){const [x1,y1]=pol(cx,cy,r2,a1),[x2,y2]=pol(cx,cy,r2,a2),[x3,y3]=pol(cx,cy,r1,a2),[x4,y4]=pol(cx,cy,r1,a1),L=(a2-a1)>180?1:0;
 return `M${x1.toFixed(2)},${y1.toFixed(2)}A${r2},${r2} 0 ${L} 1 ${x2.toFixed(2)},${y2.toFixed(2)}L${x3.toFixed(2)},${y3.toFixed(2)}A${r1},${r1} 0 ${L} 0 ${x4.toFixed(2)},${y4.toFixed(2)}Z`;}
const hhmm=h=>{h=mod(h,24);let H=Math.floor(h),M=Math.round((h-H)*60);if(M===60){H=(H+1)%24;M=0;}return H+":"+String(M).padStart(2,"0");};
// hora solar del lugar ahora mismo (con la ecuación del tiempo)
function ahoraJt(lon){const n=new Date(),utc=n.getUTCHours()+n.getUTCMinutes()/60+n.getUTCSeconds()/3600;
 let J=jdn(n.getUTCFullYear(),n.getUTCMonth()+1,n.getUTCDate());const dd=fromJ(J),N=Math.floor((Date.UTC(dd.y,dd.m-1,dd.d)-Date.UTC(dd.y,0,0))/864e5);
 const B=2*Math.PI*(N-81)/365,eot=(9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B))/60;
 let t=utc+lon/15+eot;if(t<0){t+=24;J--;}if(t>=24){t-=24;J++;}return {J,t};}
// la esfera: veinte horas en cuatro colores; grande con nombres o chica sin ellos
function esfera(J,t,lat,grande){const seg=segmentos(J,lat),h=horaReloj(J,t,lat),C=grande?170:95,R2=grande?160:90,R1=grande?78:52,ang=x=>(x-12)/24*360;let s="";
 seg.forEach(g=>{const a1=ang(g.a),a2=ang(g.b),act=g.i===h.i;
  s+=`<path d="${sector(C,C,R1,R2,a1,a2)}" fill="${RUMBOS[g.q].c}" fill-opacity="${act?1:0.4}" style="stroke:var(--papel)" stroke-width="1.5"/>`;
  const m=(a1+a2)/2,[tx,ty]=pol(C,C,(R1+R2)/2,m);
  s+=`<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" font-size="${grande?17:13}" text-anchor="middle" dominant-baseline="central">${EMO[g.s]}</text>`;
  if(grande){const[nx,ny]=pol(C,C,R2-11,m);s+=`<text x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" font-size="9" text-anchor="middle" dominant-baseline="central" fill="#fff" font-family="system-ui" font-weight="${act?700:400}">${g.i+1}</text>`;}});
 if(grande)[["mediodía",0],["ocaso",ang(h.ocaso)],["medianoche",180],["alba",ang(h.alba)]].forEach(([n,a])=>{const [x,y]=pol(C,C,R2+8,a);
  s+=`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="10" style="fill:var(--gris)" text-anchor="middle" dominant-baseline="central" font-family="system-ui">${n}</text>`;});
 const tt=h.tt,[hx,hy]=pol(C,C,R2+2,ang(tt));
 s+=`<line x1="${C}" y1="${C}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" style="stroke:var(--tinta)" stroke-width="${grande?3:2.5}" stroke-linecap="round"/>`;
 s+=`<circle cx="${C}" cy="${C}" r="${R1-4}" style="fill:var(--papel)"/>`;
 if(grande)s+=`<text x="${C}" y="${C-26}" font-size="12" text-anchor="middle" font-family="system-ui" fill="#6b625a">hora ${h.i+1} de 20</text><text x="${C}" y="${C+2}" font-size="30" text-anchor="middle" dominant-baseline="central">${EMO[h.s]}</text><text x="${C}" y="${C+30}" font-size="15" text-anchor="middle" font-family="Georgia" font-weight="bold" style="fill:var(--tinta)">${h.num} ${SIG[h.s]}</text>`;
 else s+=`<text x="${C}" y="${C}" font-size="34" text-anchor="middle" dominant-baseline="central">${EMO[h.s]}</text>`;
 const W=2*C;return {svg:`<svg viewBox="-12 -12 ${W+24} ${W+24}" role="img" aria-label="Reloj de veinte horas">${s}</svg>`,h,seg};}

/* ----- la tarjeta «Ahora mismo» de Hoy ----- */
const V={lat:19.6925,lon:-98.8438,lugar:"Teotihuacan"};
try{const g=localStorage.getItem("cuentaLugar");if(g&&[...$("v-lugar").options].some(o=>o.value===g))$("v-lugar").value=g;}catch(e){}
function leeV(){const v=$("v-lugar").value.split(",");V.lugar=v[0];V.lat=+v[1];V.lon=+v[2];}
$("v-lugar").onchange=()=>{leeV();try{localStorage.setItem("cuentaLugar",$("v-lugar").value)}catch(e){};vivo();};leeV();
function vivo(){try{const {J,t}=ahoraJt(V.lon),E=esfera(J,t,V.lat,false),h=E.h,seg=E.seg,n=mod(h.D+3,13)+1,sg=mod(h.D+19,20);
 const tt=h.tt,g=seg.find(z=>tt>=z.a&&tt<z.b)||seg[0],falta=Math.max(0,(g.b-tt)*3600),fr=(tt-g.a)/(g.b-g.a);
 $("v-dial").innerHTML=E.svg;$("v-nom").textContent=n+" "+SIG[sg];$("v-emo").textContent=EMO[sg];
 $("v-glo").textContent=n+" "+CAS[sg]+" · en maya "+n+" "+MAY[sg]+(h.D!==diaD(J)?" · ya pasó el ocaso: con el día al ocaso, corre el día siguiente":(t>=h.ocaso?" · ya pasó el ocaso; el día cambia a medianoche":""));
 $("v-hora").innerHTML="Hora "+(h.i+1)+" de 20 · <b>"+h.num+" "+SIG[h.s]+" "+EMO[h.s]+"</b> · "+RUMBOS[h.q].r+" ("+RUMBOS[h.q].d+") · "+hhmm(t)+" hora solar";
 $("v-falta").textContent=Math.floor(falta/60)+":"+String(Math.floor(falta%60)).padStart(2,"0");$("v-barra").style.width=(fr*100).toFixed(1)+"%";}catch(e){console.log(e);}}

/* ----- la pestaña Reloj ----- */
const RJ={J:hoyJ,t:12,lat:19.6925,lon:-98.8438};
opt($("rj-m"),MES);$("rj-l").innerHTML=LUGARES.map((l,i)=>'<option value="'+i+'">'+l[0]+'</option>').join("");
function rjLee(){const J=leeFecha("rj");if(J)RJ.J=J;const [h,m]=($("rj-h").value||"12:00").split(":").map(Number);RJ.t=h+m/60;const l=LUGARES[+$("rj-l").value];RJ.lat=l[1];RJ.lon=l[2];PINTA.reloj();}
["rj-d","rj-m","rj-y","rj-era","rj-h","rj-l"].forEach(id=>$(id).addEventListener("change",rjLee));
$("rj-ahora").onclick=()=>{const l=LUGARES[+$("rj-l").value],a=ahoraJt(l[2]);RJ.J=a.J;RJ.t=a.t;$("rj-h").value=String(Math.floor(a.t)).padStart(2,"0")+":"+String(Math.floor(a.t%1*60)).padStart(2,"0");PINTA.reloj();};
let rjInit=false;
PINTA.reloj=function(){if(!rjInit){rjInit=true;$("rj-ahora").click();return;}ponFecha("rj",RJ.J);const E=esfera(RJ.J,RJ.t,RJ.lat,true),h=E.h,seg=E.seg,n=mod(h.D+3,13)+1,sg=mod(h.D+19,20);
 $("rj-svg").innerHTML=E.svg;
 $("rj-txt").innerHTML=hhmm(RJ.t)+" hora solar en "+LUGARES[+$("rj-l").value][0]+": hora <b>"+(h.i+1)+"</b> del día <b>"+n+" "+SIG[sg]+"</b> "+EMO[sg]+", que se llama <b>"+h.num+" "+SIG[h.s]+"</b> "+EMO[h.s]+", en el cuarto de "+RUMBOS[h.q].r+" ("+RUMBOS[h.q].d+").";
 $("rj-cu").innerHTML=ORDENQ().map((q,pos)=>{const r=RUMBOS[q],a=seg[pos*5].a,b=seg[pos*5+4].b;
  return '<div class="'+(q===h.q?"on":"")+'" style="border-top-color:'+r.c+'"><b>'+r.r+' · '+r.d+'</b>horas '+(pos*5+1)+'–'+(pos*5+5)+' · '+r.tramo+'<br><span class="nota">'+hhmm(a)+' a '+hhmm(b)+'</span><br>'+r.s.map(i=>EMO[i]+" "+SIG[i]).join("<br>")+'</div>';}).join("");};
/* el selector del corte del día, en Hoy y en Reloj */
function corteUI(){["v-corte","rj-corte"].forEach(id=>{const e=$(id);if(e)e.value=CORTE.v;});
 const n=$("rj-nota-corte");if(n)n.textContent=ocasoM()?"Con el día al ocaso, las veinte horas van del ocaso de la víspera al ocaso del día, y las horas de la noche ya son del día siguiente.":"Con el día a medianoche, las veinte horas van de medianoche a medianoche: las cinco horas del ocaso a la medianoche cierran el día.";}
["v-corte","rj-corte"].forEach(id=>{const e=$(id);if(e)e.onchange=()=>{CORTE.v=e.value;try{localStorage.setItem("cuentaCorte",CORTE.v)}catch(x){};corteUI();vivo();if(rjInit)PINTA.reloj();};});
corteUI();

/* ========================= CANCHAS (de «Firmas y canchas») ========================= */
(function(){const R=Math.PI/180,v=id=>$("cn-"+id);
function giro(phi){const t=Math.tan(Math.abs(phi)*R);return t>=1?null:90-Math.acos(t)/R;}
function zenithDates(phi){const res=[];for(let d=0;d<365;d++){const dec=decl(d+1),dec2=decl(d+2);
  if((dec-phi)*(dec2-phi)<=0)res.push(d);}return res.map(d=>{const f=new Date(2026,0,1+d);return f.toLocaleDateString('es-MX',{day:'numeric',month:'long'});});}
function dibuja(phi,r){const c=v("cv"),x=c.getContext('2d'),W=520,C=260;x.clearRect(0,0,W,W);
  x.strokeStyle='#ccc';x.lineWidth=1;x.beginPath();x.arc(C,C,220,0,2*Math.PI);x.stroke();
  x.fillStyle='#6b625a';x.font='16px system-ui';x.fillText('N',C-5,30);x.fillText('S',C-5,505);x.fillText('E',495,C+5);x.fillText('O',15,C+5);
  const lin=(az,col,w,dash)=>{x.setLineDash(dash||[]);x.strokeStyle=col;x.lineWidth=w;const a=(az-90)*R;x.beginPath();x.moveTo(C-215*Math.cos(a),C-215*Math.sin(a));x.lineTo(C+215*Math.cos(a),C+215*Math.sin(a));x.stroke();x.setLineDash([]);};
  lin(0,'#1f5f9e',2);lin(90,'#2f5d4a',1.5,[6,4]);lin(15.5,'#7a3d2e',1.5,[2,4]);if(r!==null)lin(-r,'#b8742a',4);
  x.fillStyle='#1f5f9e';x.fillText('meridiano',C+6,60);x.fillStyle='#7a3d2e';x.fillText('15.5° (red)',C+70,80);
  if(r!==null){x.fillStyle='#b8742a';x.fillText('giro propio '+r.toFixed(1)+'°',20,60);}}
function calc1(){const phi=parseFloat(v("lat").value),r=giro(phi);let s='';
  if(r===null)s='Fuera del trópico: el Sol nunca pasa por el cenit. Firmas posibles: meridiano, red (15.5°) o solsticio.';
  else{const az=90-r;s=`Giro propio: <b>${r.toFixed(1)}°</b> (callejón ${phi>=0?'al oeste':'al este'} del norte; eje cruzado a ${az.toFixed(1)}°).<br>Días del cenit: ${zenithDates(phi).join(' y ')}.<br>Firmas posibles aquí: meridiano 0° · red 15.5° · propia ${r.toFixed(1)}° · solsticio.`;}
  v("o1").innerHTML=s;dibuja(phi,r);}
function calc2(){const phi=parseFloat(v("lat").value);let e=parseFloat(v("eje").value);let d=((e+45)%90+90)%90-45;const r=giro(phi);
  const c=[['meridiano («somos del origen»)',0],['red 15.5° («somos de la red»)',15.5],['red 15.5°',-15.5]];if(r!==null)c.push(['giro propio («somos de aquí»)',r],['giro propio',-r]);
  let best=null;for(const[n,t]of c){const dd=Math.abs(d-t);if(best===null||dd<best[1])best=[n,dd];}
  let s=`Desviación respecto del norte: <b>${d.toFixed(1)}°</b>.<br>`;
  s+=best[1]<=2?`Firma más cercana: <b>${best[0]}</b> (a ${best[1].toFixed(1)}°).`:`No cae a ±2° de ninguna firma de latitud (la más cercana: ${best[0]}, a ${best[1].toFixed(1)}°).`;
  if(Math.abs(Math.abs(d)-24.5)<=2.5)s+='<br>Cerca de la familia del solsticio («somos de todos», como Cholula).';v("o2").innerHTML=s;}
function calc3(){const y=parseFloat(v("anio").value),ini=v("ini").value,y0=ini==='29nov'?650:-1450,d=(y-y0)/72;
  v("o3").innerHTML=`El cruce del Sol por la Vía Láctea cae <b>${Math.abs(d).toFixed(1)} días ${d>=0?'después':'antes'}</b> del inicio de Quecholli.<br>Coincidencia exacta hacia el ${y0<0?(-y0)+' a. C.':y0+' d. C.'} (aproximación lineal, un día cada 72 años; el cálculo fino está en el registro 151).`;}
function decl(doy){return (n=>{const g=2*Math.PI/365*(n-1);return (0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g))*180/Math.PI;})(doy);}
function doyOf(d){const s=new Date(d.getFullYear(),0,0);return Math.round((d-s)/864e5);}
function fdoy(n){const f=new Date(2026,0,n);return f.toLocaleDateString('es-MX',{day:'numeric',month:'short'});}
function azPuesta(dec,phi){const c=Math.sin(dec*R)/Math.cos(phi*R);if(Math.abs(c)>1)return null;const A=Math.acos(c)/R;return [A,360-A];}
function angd(a,b){return Math.abs(((a-b)%360+540)%360-180);}
function calc4(){const phi=parseFloat(v("lat").value),e=parseFloat(v("eje").value),L=parseFloat(v("largo").value),W=parseFloat(v("ancho").value),h=parseFloat(v("aguj").value)/100;
  const dt=new Date(v("fecha").value+'T12:00');if(isNaN(dt))return;const n=doyOf(dt),dec=decl(n);
  const H=Math.acos(Math.max(-1,Math.min(1,-Math.tan(phi*R)*Math.tan(dec*R))))/R,dia_=2*H/15*60,noche=1440-dia_;
  let s=`<b>Reloj de 20 horas:</b> de día, 10 horas de sol de <b>${(dia_/10).toFixed(1)} min</b>; de noche, 10 horas de <b>${(noche/10).toFixed(1)} min</b> si se cuentan por el Sol, o de <b>71.8 min</b> si se cuentan por las estrellas. Cada veintena el cielo de noche se corre una hora de estrellas (18.25 días por hora).<br>`;
  const az=azPuesta(dec,phi);
  if(az){const semi=Math.atan(W/2/L)/R;
    s+=`<b>El Sol en el horizonte:</b> sale a ${az[0].toFixed(1)}° y se pone a ${az[1].toFixed(1)}°. Visto de punta, el callejón abarca ±${semi.toFixed(1)}° alrededor de su eje.<br>`;
    const ends=[((e%360)+360)%360,((e+180)%360+360)%360],dentro=[];
    for(let k=1;k<=365;k++){const a=azPuesta(decl(k),phi);if(!a)continue;if(ends.some(x=>angd(x,a[0])<=semi||angd(x,a[1])<=semi))dentro.push(k);}
    const hoy=ends.some(x=>angd(x,az[0])<=semi||angd(x,az[1])<=semi),rachas=[];
    for(const k of dentro){const r=rachas[rachas.length-1];if(r&&k===r[1]+1)r[1]=k;else rachas.push([k,k]);}
    s+=rachas.length?`Días del año en que el Sol sale o se pone dentro del callejón: ${rachas.map(r=>fdoy(r[0])+'–'+fdoy(r[1])+' ('+(r[1]-r[0]+1)+' d)').join(' · ')}. ${hoy?'<b>Esta fecha cae dentro.</b>':'Esta fecha queda fuera.'}<br>`:'Con este eje el Sol nunca sale ni se pone dentro del callejón.<br>';
    const ap=h/(L/2)/R,vel=0.25*Math.cos(dec*R);
    s+=`<b>La mira del anillo:</b> un agujero de ${(h*100).toFixed(0)} cm visto desde la cabecera (a ${(L/2).toFixed(1)} m) cubre ${ap.toFixed(2)}°; el Sol bajo lo cruza en unos <b>${(ap/vel).toFixed(1)} min</b> (1/20 de hora = 3.6 min).`;
  }else s+='En esta latitud y fecha el Sol no sale o no se pone.';
  v("o4").innerHTML=s;}
['lat','eje','anio','ini'].forEach(i=>v(i).addEventListener('input',()=>{calc1();calc2();calc3();calc4();}));
['fecha','largo','ancho','aguj'].forEach(i=>v(i).addEventListener('input',calc4));
let ya=false;PINTA.canchas=()=>{if(!ya){ya=true;calc1();calc2();calc3();calc4();}};})();

/* ========================= TAMBOR (de «La cuenta en tambor») ========================= */
(function(){const Sg=SIG;
const C=[["a","Tico Toco Toco Tiqui Ti"],["b","To To To To Tiqui Tiqui To To To"],["c","Totoco Totoco Totoco To"],["d","To Ticoto Ticoto Titico"],["e","Tocoto Toti Coti Co"],["f","Titiqui Tití Titiqui Titiqui To"],["g","Tinco Tinco Tinti"],["h","Ticon Ticon Ticoton"],["i","Totititi Toti Tihti Tihtiti"],["j","Tocontin Tocontin Toco Toco Toco"],["k","Toti Tihti Tití Tihtiti"],["l","Toco Toco Tiqui Tocón Tiquitín"],["n","Tocóntoco Tóntintón Tintinti"],["ñ","Títitititi Ticón Ticón Ticotón"]];
const sil=w=>w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").match(/(?:qu|[^aeiou])*[aeiou]n?h?/g)||[];
const CS=C.map(([k,t])=>({k,t,s:t.split(" ").flatMap(sil)})),T=id=>$("tb-"+id);
let ctx=null,on=false,paso=0,next=0,timer=null,pi=0;
const modo=()=>T("modo").value,bpm=()=>+T("pulso").value,largo=()=>({t:260,x:365,v:40,c:CS[pi].s.length})[modo()];
function golpe(t,f,g,d=0.18){const o=ctx.createOscillator(),a=ctx.createGain();o.type="sine";o.frequency.setValueAtTime(f*1.6,t);o.frequency.exponentialRampToValueAtTime(f,t+0.03);a.gain.setValueAtTime(0.0001,t);a.gain.exponentialRampToValueAtTime(g,t+0.005);a.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(a).connect(ctx.destination);o.start(t);o.stop(t+d+0.02);}
function sonar(p,t){const m=modo();
 if(m==="t"){const n=p%13+1,s=p%20;golpe(t,n===1?330:150,s===0?0.9:0.45);if(n===1)golpe(t,495,0.25,0.1);}
 else if(m==="x"){if(p<360){const s=p%20;golpe(t,150,s===0?0.9:0.45);if(s===0)golpe(t,330,0.3);}else golpe(t,110,0.2,0.35);}
 else if(m==="v"){golpe(t,140,0.25,0.08);if(p%8===0)golpe(t,220,0.7);if(p%5===0)golpe(t,330,0.6);}
 else{const s=CS[pi].s[p];const f=s.startsWith("ti")?300:s.startsWith("to")?150:210;golpe(t,f,0.7);}}
function cuadro(p){const m=modo(),L=largo();
 if(m==="t"){T("nombre").textContent=`${p%13+1} ${Sg[p%20]} ${EMO[p%20]}`;T("pos").textContent=`lugar ${p} de 260 (golpe ${p+1}) · trecena ${Math.floor(p/13)+1} · veintena ${Math.floor(p/20)+1}`;}
 else if(m==="x"){T("nombre").textContent=p<360?`${p%20===0?"asiento (lugar 0)":"lugar "+(p%20)} de ${VEI[Math.floor(p/20)]}`:`nemontemi ${p-359} de 5`;T("pos").textContent=`golpe ${p+1} de 365`;}
 else if(m==="v"){T("nombre").textContent=`${p%8===0?"8 ":""}${p%5===0?"5 ":""}${p%40===0?"· juntos":""}`.trim()||"·";T("pos").textContent=`golpe ${p+1} de 40 · el de 5 golpea cada 8 y el de 8 cada 5`;}
 else{T("nombre").textContent=`Fórmula ${CS[pi].k}`;T("pos").textContent=`golpe ${p+1} de ${L}`;[...T("pat").children].forEach((e,i)=>e.classList.toggle("on",i===p));}
 const pts=T("rueda").querySelectorAll("circle.p");pts.forEach((c,i)=>{c.setAttribute("r",i===p?7:i<p?3.2:2.6);c.style.opacity=i<=p?1:.35;});}
function dibujar(){const m=modo(),L=largo();let h=`<circle cx="200" cy="200" r="168" fill="none" stroke="#6b625a" stroke-opacity=".35" stroke-width="1"/>`;
 for(let i=0;i<L;i++){const a=-Math.PI/2+2*Math.PI*i/L,x=200+168*Math.cos(a),y=200+168*Math.sin(a);
  let col="#9b8f84";if(m==="t"){if(i%13===0)col="#9b2d1f";if(i%20===0)col="#b8742a";}if(m==="x"){if(i>=360)col="#9b2d1f";else if(i%20===0)col="#b8742a";}if(m==="v"){if(i%5===0)col="#9b2d1f";if(i%8===0)col="#b8742a";}
  h+=`<circle class="p" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${col}"/>`;}
 const t=m==="t"?"13 × 20":m==="x"?"18 × 20 + 5":m==="v"?"5 : 8":"Cantares";
 h+=`<text x="200" y="196" text-anchor="middle" font-family="Georgia,serif" font-size="34" font-weight="700" fill="#1f1a16">${t}</text><text x="200" y="226" text-anchor="middle" font-size="15" fill="#6b625a" font-family="system-ui">${L} golpes</text>`;
 T("rueda").innerHTML=h;T("modoTxt").textContent=T("modo").selectedOptions[0].textContent;
 T("pat").hidden=m!=="c";if(m==="c")T("pat").innerHTML=CS[pi].s.map(s=>`<span>${s}</span>`).join(" ");cuadro(Math.min(paso,L-1));}
function prog(){const d=60/bpm();while(next<ctx.currentTime+0.12){const p=paso,t=next;sonar(p,t);setTimeout(()=>cuadro(p),Math.max(0,(t-ctx.currentTime)*1000));next+=d;paso++;if(paso>=largo()){paso=0;if(modo()==="c"){pi=(pi+1)%CS.length;setTimeout(dibujar,Math.max(0,(next-ctx.currentTime)*1000));}}}}
function parar(){if(on){on=false;clearInterval(timer);T("tocar").textContent="Tocar";}}
T("tocar").addEventListener("click",async()=>{try{if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();await ctx.resume();}catch(e){T("pos").textContent="El navegador no deja tocar sonido aquí.";return;}
 on=!on;T("tocar").textContent=on?"Parar":"Tocar";if(on){next=ctx.currentTime+0.05;timer=setInterval(prog,25);}else clearInterval(timer);});
T("modo").addEventListener("change",()=>{paso=0;pi=0;if(ctx)next=ctx.currentTime+0.05;dibujar();});
T("pulso").addEventListener("input",()=>T("bpm").textContent=bpm());
let ya=false;PINTA.tambor=()=>{if(!ya){ya=true;dibujar();}};
document.querySelectorAll("nav button").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.t!=="tambor")parar();}));})();

/* ========================= CIELO: las calculadoras técnicas, dentro de la página ========================= */
const CIELO=[["Las_tres_ecuaciones.html","⚙️ Las tres cuentas"],["Cuenta_del_Sur.html","🌙 Cuenta del Sur"],["Cuenta_del_Ecuador.html","☀️ Cuenta del Ecuador"],["Cuenta_de_Anahuac_completa.html","🌑 Eclipses y Soles"]];
$("ci-sub").innerHTML=CIELO.map(([f,n],i)=>'<button data-i="'+i+'">'+n+'</button>').join("");
const CSSM='@media(max-width:700px){body{padding:6px!important}main{padding:6px!important}table{font-size:12px!important}h1{font-size:22px!important}*{min-width:0}svg{max-width:100%!important;height:auto!important}#mecanismo,[style*="min-width"]{min-width:0!important;width:100%!important;max-width:100%!important}}'+
 '.envuelto{overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%}';
function ajustaMarco(){const f=$("ci-marco");try{const d=f.contentDocument;if(!d||!d.body)return;
  if(!d.getElementById("sitio-css")){const st=d.createElement("style");st.id="sitio-css";st.textContent=CSSM;d.head.appendChild(st);
   d.querySelectorAll("table").forEach(t=>{const p=t.parentElement;if(p&&getComputedStyle(p).overflowX==="visible"){const w=d.createElement("div");w.className="envuelto";p.insertBefore(w,t);w.appendChild(t);}});
   d.querySelectorAll('a[href^="http"]').forEach(a=>a.target="_blank");}
  f.style.height=Math.max(600,d.documentElement.scrollHeight+20)+"px";}catch(e){f.style.height="1600px";}}
function cielo(i){$("ci-sub").querySelectorAll("button").forEach(b=>b.classList.toggle("on",+b.dataset.i===i));const f=$("ci-marco");
 f.onload=()=>{ajustaMarco();let n=0;const t=setInterval(()=>{ajustaMarco();if(++n>20)clearInterval(t);},500);};f.src=CIELO[i][0];}
$("ci-sub").querySelectorAll("button").forEach(b=>b.onclick=()=>cielo(+b.dataset.i));
let ciYa=false;PINTA.cielo=()=>{if(!ciYa){ciYa=true;cielo(0);}};
PINTA.mas=()=>{};
/* Ruedas en el teléfono: acercar el dibujo a los engranes */
{const p0=PINTA.ruedas;PINTA.ruedas=function(){p0&&p0.apply(this,arguments);if(innerWidth<=700)$("g-svg").setAttribute("viewBox","270 "+(150-(G.sep||0))+" 460 "+(520+2*(G.sep||0)));};
 addEventListener("resize",()=>{if(!$("t-ruedas").hidden)$("g-svg").setAttribute("viewBox",innerWidth<=700?"270 "+(150-(G.sep||0))+" 460 "+(520+2*(G.sep||0)):"0 "+(150-(G.sep||0))+" 1000 "+(520+2*(G.sep||0)));});}

/* ========================= ALTURA para Squarespace (el bloque de código la escucha) ========================= */
function avisaAltura(){let ult=0;const f=()=>{const h=document.documentElement.scrollHeight;if(h!==ult){ult=h;try{parent.postMessage({cuentaAltura:h},"*");}catch(e){}}};
 f();setInterval(f,700);}
/* al tocar una pestaña, la página de Squarespace sube al principio del sitio */
document.querySelectorAll("nav button, #e-ir button").forEach(b=>b.addEventListener("click",()=>{try{parent.postMessage({cuentaArriba:1},"*");}catch(e){}}));
/* ========================= APP Y CALENDARIO ========================= */
{const base=location.href.split("#")[0].split("?")[0].replace(/[^/]*$/,""),ics=base+"cuenta.ics",wc=ics.replace(/^https?:/,"webcal:");
 $("cal-apple").href=wc;$("cal-google").href="https://calendar.google.com/calendar/r?cid="+encodeURIComponent(wc);$("cal-url").textContent=ics;
 if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"))navigator.serviceWorker.register("sw.js").catch(()=>{});
 let aviso=null;addEventListener("beforeinstallprompt",e=>{e.preventDefault();aviso=e;$("ins-btn").hidden=false;});
 $("ins-btn").onclick=async()=>{if(!aviso)return;aviso.prompt();await aviso.userChoice;aviso=null;$("ins-btn").hidden=true;};
 const app=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
 if(app){$("ins-txt").textContent="Ya la tienes instalada. 🙂";$("ins-ios").hidden=true;}}

/* ========================= DÍA Y NOCHE ========================= */
{const M=["auto","noche","dia"],ET={auto:"🌗 auto",noche:"🌙 noche",dia:"☀️ día"};let modo="auto";
 try{modo=localStorage.getItem("cuentaTema")||"auto";}catch(e){}
 const tc=document.querySelector('meta[name="theme-color"]');
 function aplica(){let n;if(modo==="auto"){const {J,t}=ahoraJt(V.lon),b=bordes(J,V.lat);n=t<b.alba||t>=b.ocaso;}else n=modo==="noche";
  document.body.classList.toggle("noche",n);if(tc)tc.content=n?"#121b29":"#2f5d4a";$("tema").textContent=ET[modo];}
 $("tema").onclick=()=>{modo=M[(M.indexOf(modo)+1)%3];try{localStorage.setItem("cuentaTema",modo)}catch(e){};aplica();};
 aplica();setInterval(aplica,60000);$("v-lugar").addEventListener("change",aplica);}
/* ========================= EL DÍA EN LOS CÓDICES Y MIS NOTAS ========================= */
// Patronos de los 20 signos y rumbos (Códice Borgia 9–13 y Vaticano B; resumen en Boone 2007).
const PATRON=["Tonacatecuhtli","Quetzalcóatl","Tepeyóllotl","Huehuecóyotl","Chalchiuhtlicue","Tecciztécatl","Tláloc","Mayáhuel","Xiuhtecuhtli","Mictlantecuhtli",
 "Xochipilli","Patécatl","Tezcatlipoca","Tlazoltéotl","Xipe Tótec","Itzpapálotl","Xólotl","Chalchiuhtotolin","Tonatiuh","Xochiquétzal"];
const RUMBO_S=["oriente","norte","poniente","sur"];
// Patronos de las 20 trecenas, en orden desde 1 Cipactli (Códice Borbónico y Tonalámatl Aubin; resumen en Boone 2007).
const PATRON_T=["Tonacatecuhtli","Quetzalcóatl","Tepeyóllotl","Huehuecóyotl","Chalchiuhtlicue","Tonatiuh","Tláloc","Mayáhuel","Xiuhtecuhtli","Mictlantecuhtli",
 "Patécatl","Itztlacoliuhqui","Tlazoltéotl","Xipe Tótec","Itzpapálotl","Xólotl","Chalchiuhtotolin","Chantico","Xochiquétzal","Xiuhtecuhtli e Itztli"];
// Los nueve Señores de la Noche, G1 a G9 (Seler; Caso).
const NOCHE9=["Xiuhtecuhtli","Itztli","Piltzintecuhtli","Centéotl","Mictlantecuhtli","Chalchiuhtlicue","Tlazoltéotl","Tepeyóllotl","Tláloc"];
let NOTAS={};try{NOTAS=JSON.parse(localStorage.getItem("cuentaNotas")||"{}");}catch(e){}
const guardaNotas=()=>{try{localStorage.setItem("cuentaNotas",JSON.stringify(NOTAS));}catch(e){}};
function codices(J){const o=dia(J),p=o.p,k=Math.floor((p-1)/13),s0=(13*k)%20,g=mod(o.D+8,9)+1;
 return '<div class="codx"><b>📜 El día en los códices</b>'+
  '<div>'+EMO[o.s]+' Signo <b>'+SIG[o.s]+'</b>: patrono <b>'+PATRON[o.s]+'</b>, rumbo '+RUMBO_S[o.s%4]+'.</div>'+
  '<div>'+EMO[s0]+' Trecena de <b>1 '+SIG[s0]+'</b> (la '+(k+1)+' de 20, día '+(mod(p-1,13)+1)+' de 13): patrono <b>'+PATRON_T[k]+'</b>.</div>'+
  '<div>🌙 Señor de la noche: <b>G'+g+' · '+NOCHE9[g-1]+'</b>.</div>'+
  '<p class="nota">Según los libros adivinatorios (Borgia, Vaticano B, Borbónico, Tonalámatl Aubin; resumen de Boone 2007, <i>Cycles of Time and Meaning in the Mexican Books of Fate</i>). Los códices no siempre coinciden. No es un pronóstico: es lo que esos libros asociaban a cada día.</p></div>';}
function notaHTML(J){const t=NOTAS[J]||"";return '<div class="mnota"><b>📝 Mi nota de este día</b><textarea id="nota-t" rows="3" placeholder="Escribe aquí: una ceremonia, un recuerdo, una siembra…">'+t.replace(/</g,"&lt;")+'</textarea><div class="nota">Se guarda sólo en este aparato. <a href="#" id="nota-dl">Descargar todas mis notas</a></div></div>';}
const diaInfo0=diaInfo;
diaInfo=function(J){diaInfo0(J);$("y-dia").insertAdjacentHTML("beforeend",codices(J)+notaHTML(J));
 $("nota-t").addEventListener("input",e=>{const v=e.target.value.trim();if(v)NOTAS[J]=e.target.value;else delete NOTAS[J];guardaNotas();marcaNotas();});
 $("nota-dl").onclick=e=>{e.preventDefault();const ks=Object.keys(NOTAS).map(Number).sort((a,b)=>a-b);
  const txt=ks.map(k=>{const o=dia(k);return fecha(k)+" · "+o.n+" "+SIG[o.s]+"\n"+NOTAS[k]+"\n";}).join("\n")||"(sin notas)";
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"text/plain"}));a.download="mis_notas_cuenta.txt";a.click();};};
function marcaNotas(){document.querySelectorAll("#y-grid [data-j],#y-movil [data-j]").forEach(c=>c.classList.toggle("connota",!!NOTAS[c.dataset.j]));}
{const pa=PINTA.anio;PINTA.anio=function(){pa.apply(this,arguments);marcaNotas();};}
// En «Hoy», bajo el reloj: lo mismo para el día que corre
{const v0=vivo;let ultimo=null;vivo=function(){v0();try{const {J,t}=ahoraJt(V.lon),h=horaReloj(J,t,V.lat),Jd=h.D===diaD(J)?J:J+1;
 if(Jd!==ultimo){ultimo=Jd;let e=$("v-codx");if(!e){e=document.createElement("div");e.id="v-codx";$("v-barra").parentElement.parentElement.appendChild(e);}e.innerHTML=codices(Jd);}}catch(err){}};}
/* ========================= LA CANCHA ANIMADA ========================= */
(function(){const R=Math.PI/180,$c=id=>$("ca-"+id);
 const CL={lat:19.69,dia:0,play:null};
 $c("l").innerHTML=LUGARES.map((l,i)=>'<option value="'+i+'">'+l[0]+'</option>').join("")+'<option value="x">Otro (escribo la latitud)</option>';
 const declD=(n=>{const g=2*Math.PI/365*(n-1);return (0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g))*180/Math.PI;});              // declinación del Sol, día n del año (1 = 1 ene)
 const azOrto=(dec,phi)=>{const c=Math.sin(dec*R)/Math.cos(phi*R);return Math.abs(c)>1?null:Math.acos(c)/R;}; // acimut de la salida, desde el norte
 function sol(dec,phi,H){const d=dec*R,f=phi*R,h=H*15*R,alt=Math.asin(Math.sin(f)*Math.sin(d)+Math.cos(f)*Math.cos(d)*Math.cos(h));
  let az=Math.atan2(-Math.sin(h)*Math.cos(d),Math.cos(f)*Math.sin(d)-Math.sin(f)*Math.cos(d)*Math.cos(h))/R;return {alt:alt/R,az:(az+360)%360};}
 const giro=phi=>{const t=Math.tan(Math.abs(phi)*R);return t>=1?null:90-Math.acos(t)/R;};
 const fD=n=>{const f=new Date(2026,0,n);return f.toLocaleDateString('es-MX',{day:'numeric',month:'long'});};
 // eje del callejón (acimut, 0–180) según la elección
 function eje(){const phi=CL.lat,t=$c("tipo").value,g=giro(phi);
  if(t==="propio"){if(g===null)return null;return phi>=0?360-g:g;}
  if(t==="meridiano")return 0;if(t==="red")return 360-15.5;if(t==="equi")return 90;
  if(t==="solsticio"){const a=azOrto(23.44,phi);return a===null?null:(a+270)%360;}
  return ((+$c("eje").value%360)+360)%360;}
 /* Lectura de la obra (§101): los anillos van a media cancha, uno en cada muro, con el agujero a lo largo del callejón.
    El ojo, en la cabecera en línea con el anillo y a su altura: el agujero empata con el horizonte y el Sol, al meterse en él, marca el inicio o el fin del día.
    Callejón de Xochicalco (51 × 9 m): visto de punta abarca ±5.0°; el agujero de 30 cm a 25.5 m, ±0.34°. */
 const LC=51,AC=9,SEMI=Math.atan(AC/2/LC)/R,AGU=Math.atan(.15/(LC/2))/R,dAng=(a,b)=>Math.abs(((a-b)%360+540)%360-180);
 function ventanas(E,tol){const res=[];for(let n=1;n<=365;n++){const a=azOrto(declD(n),CL.lat);if(a===null)continue;
   if(dAng(a,E)<=tol||dAng(a,(E+180)%360)<=tol||dAng(360-a,E)<=tol||dAng(360-a,(E+180)%360)<=tol)res.push(n);}
  const r=[];res.forEach(n=>{const u=r[r.length-1];if(u&&n===u[1]+1)u[1]=n;else r.push([n,n]);});return r;}
 const fR=r=>r.map(x=>x[0]===x[1]?'el '+fD(x[0]):'del '+fD(x[0])+' al '+fD(x[1])).join(' y ');
 function pinta(){const phi=CL.lat,E0=eje(),n=CL.dia+1,dec=declD(n),ao=azOrto(dec,phi),ap=ao===null?null:360-ao;
  const Jx=jdn(2026,1,1)+CL.dia,o=dia(Jx);
  $c("fecha").innerHTML='<b>'+fD(n)+'</b> · '+o.n+' '+SIG[o.s]+' '+EMO[o.s]+(ao!==null?' · el Sol sale a '+ao.toFixed(1)+'° y se pone a '+ap.toFixed(1)+'°':'');
  if(E0===null){$c("como").innerHTML="En esta latitud el Sol nunca pasa por el cenit: el giro propio no existe. Prueba el meridiano, la red, el solsticio o el equinoccio.";$c("plano").innerHTML="";$c("vista").innerHTML="";$c("lee").textContent="";return;}
  // el eje del callejón, con su punta hacia el oriente (E) y hacia el poniente (W)
  const E=Math.sin(E0*R)<0?(E0+180)%360:E0,W=(E+180)%360,cruz=(E+90)%360,desv=((E0+180)%360)-180;
  const vV=ventanas(E,SEMI),vA=ventanas(E,AGU+.27);
  $c("como").innerHTML='Para hacer la tuya aquí: traza el callejón con su eje largo a <b>'+Math.abs(desv).toFixed(1)+'° '+(desv<0?'al oeste':'al este')+' del norte</b> (rumbo '+E.toFixed(1)+'° – '+W.toFixed(1)+'°); el eje cruzado, de un muro al otro, apunta a '+(Math.sin(cruz*R)>0?cruz:(cruz+180)%360).toFixed(1)+'° por el oriente. '+
   'Pon los dos anillos a media cancha, uno en cada muro, <b>con el agujero a lo largo del callejón</b>. Desde la cabecera, en línea con un anillo y a su altura, el agujero empata con el horizonte. '+
   (vV.length?'Visto de punta, el Sol sale o se pone dentro del callejón '+fR(vV)+'. ':'Con este eje el Sol nunca sale ni se pone dentro del callejón: de día sirven la sombra del anillo y la del muro, y de noche el callejón es mira de estrellas. ')+
   (vA.length?'Pasa por el anillo '+fR(vA)+'.':'');
  // ---- planta
  const C=200,P=(r,a)=>[C+r*Math.sin(a*R),C-r*Math.cos(a*R)];let s="";
  s+='<circle cx="200" cy="200" r="178" fill="none" stroke="#c9bfae" stroke-dasharray="3 5"/>';
  [["N",0],["E",90],["S",180],["O",270]].forEach(([t,a])=>{const[x,y]=P(190,a);s+='<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-size="14" font-family="system-ui" style="fill:var(--gris)">'+t+'</text>';});
  const aMin=azOrto(23.44,phi),aMax=azOrto(-23.44,phi);
  if(aMin!==null){const arcoA=(a1,a2,col)=>{const[x1,y1]=P(170,a1),[x2,y2]=P(170,a2);s+='<path d="M200,200L'+x1+','+y1+'A170,170 0 0 1 '+x2+','+y2+'Z" fill="'+col+'" opacity=".18"/>';};
   arcoA(aMin,aMax,"#e0a13a");arcoA(360-aMax,360-aMin,"#c0603a");}
  // la ventana del callejón visto de punta, en los dos extremos
  [E,W].forEach(a=>{const[x1,y1]=P(172,a-SEMI),[x2,y2]=P(172,a+SEMI);s+='<path d="M200,200L'+x1+','+y1+'A172,172 0 0 1 '+x2+','+y2+'Z" fill="#7aa7c7" opacity=".22"/>';});
  // la cancha en I, con los anillos a media cancha y el agujero a lo largo del callejón
  s+='<g transform="rotate('+E0+' 200 200)">'+
   '<rect x="182" y="96" width="36" height="208" rx="3" fill="#d9c9a6" stroke="#7a5d3a" stroke-width="2"/>'+
   '<rect x="146" y="70" width="108" height="34" rx="3" fill="#cdb98f" stroke="#7a5d3a" stroke-width="2"/>'+
   '<rect x="146" y="296" width="108" height="34" rx="3" fill="#cdb98f" stroke="#7a5d3a" stroke-width="2"/>'+
   '<line x1="182" y1="200" x2="218" y2="200" stroke="#7a5d3a" stroke-dasharray="2 3"/>'+
   '<rect x="174" y="196.5" width="8" height="7" rx="1.5" fill="#1f1a16"/><rect x="218" y="196.5" width="8" height="7" rx="1.5" fill="#1f1a16"/>'+
   '<line x1="178" y1="104" x2="178" y2="296" stroke="#b8742a" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="222" y1="104" x2="222" y2="296" stroke="#b8742a" stroke-width="1.2" stroke-dasharray="5 4"/>'+
   '<circle cx="178" cy="300" r="4" fill="#b8742a"/><circle cx="222" cy="100" r="4" fill="#b8742a"/></g>';
  let al=false,dentro=false,fin=E;
  if(ao!==null){const dS=Math.min(dAng(ao,E),dAng(ao,W)),dP=Math.min(dAng(ap,E),dAng(ap,W));fin=dS<=dP?(dAng(ao,E)<dAng(ao,W)?E:W):(dAng(ap,E)<dAng(ap,W)?E:W);
   al=Math.min(dS,dP)<=AGU+.27;dentro=Math.min(dS,dP)<=SEMI;
   const[x,y]=P(165,ao),[x2,y2]=P(165,ap);
   s+='<line x1="200" y1="200" x2="'+x+'" y2="'+y+'" stroke="#e0a13a" stroke-width="'+(dentro?4:2.5)+'"/>';
   s+='<line x1="200" y1="200" x2="'+x2+'" y2="'+y2+'" stroke="#c0603a" stroke-width="'+(dentro?4:2.5)+'"/>';
   s+='<text x="'+x+'" y="'+(y+8)+'" font-size="24" text-anchor="middle">☀️</text><text x="'+x2+'" y="'+(y2+8)+'" font-size="22" text-anchor="middle">🌇</text>';
   if(al)s+='<circle cx="200" cy="200" r="30" fill="#f2c14e" opacity=".35"><animate attributeName="r" values="20;40;20" dur="1.6s" repeatCount="indefinite"/></circle>';}
  $c("plano").innerHTML=s;
  // ---- vista: desde la cabecera, por el anillo, al extremo del callejón donde hoy el Sol sale o se pone más cerca
  let v="",Wd=400,H0=150,k=26;const X=az=>Wd/2+((((az-fin)%360)+540)%360-180)*k,Y=alt=>H0-alt*k;
  v+='<rect x="0" y="0" width="400" height="'+H0+'" style="fill:#cfe3f1"/><rect x="0" y="'+H0+'" width="400" height="80" style="fill:#b9a27a"/>';
  // los dos taludes vistos de punta (el callejón abarca ±'+SEMI+'°)
  const xl=X(fin-SEMI),xr=X(fin+SEMI);v+='<path d="M0,230L0,'+(H0-40)+'L'+xl+','+(H0-8)+'L'+xl+',230Z" fill="#a8916a"/><path d="M400,230L400,'+(H0-40)+'L'+xr+','+(H0-8)+'L'+xr+',230Z" fill="#a8916a"/>';
  for(let g=-6;g<=6;g+=2){const x=Wd/2+g*k;v+='<line x1="'+x+'" y1="'+H0+'" x2="'+x+'" y2="'+(H0+5)+'" stroke="#6b5a3a"/><text x="'+x+'" y="'+(H0+18)+'" font-size="10" text-anchor="middle" font-family="system-ui" fill="#4a3d2a">'+(g===0?fin.toFixed(0)+'°':(g>0?'+':'')+g+'°')+'</text>';}
  if(ao!==null){const sube=dAng(ao,fin)<=dAng(ap,fin);let H=Math.acos(Math.max(-1,Math.min(1,-Math.tan(phi*R)*Math.tan(dec*R))))/R/15;H=sube?-H:H;let cam="";
   for(let i=-30;i<=30;i++){const q=sol(dec,phi,H+i*.008);if(q.alt<-1||q.alt>6)continue;cam+=(cam?"L":"M")+X(q.az).toFixed(1)+","+Y(q.alt).toFixed(1);}
   v+='<path d="'+cam+'" fill="none" stroke="#e0a13a" stroke-width="1.5" stroke-dasharray="3 3"/>';
   const t0=(performance.now()/5000)%1,q=sol(dec,phi,H+(sube?1:-1)*(t0*.12-.02));
   if(q.alt>-.3)v+='<circle cx="'+X(q.az).toFixed(1)+'" cy="'+Y(q.alt).toFixed(1)+'" r="'+(0.27*k).toFixed(1)+'" fill="#f2b632" stroke="#e07a1f"/>';}
  // el anillo, de frente, con el agujero sobre el horizonte
  v+='<circle cx="200" cy="'+H0+'" r="'+(.79*k).toFixed(1)+'" fill="none" stroke="#5a4a38" stroke-width="'+(.9*k).toFixed(1)+'" opacity=".93"/><circle cx="200" cy="'+H0+'" r="'+(AGU*k).toFixed(1)+'" fill="none" stroke="#3a2f26" stroke-width="1"/>';
  $c("vista").innerHTML=v;
  const off=ao===null?null:(dAng(ao,fin)<=dAng(ap,fin)?((ao-fin+540)%360-180):((ap-fin+540)%360-180));
  $c("vtxt").innerHTML=off===null?'En esta latitud y fecha el Sol no sale o no se pone.':al?'<b>☀️ ¡Hoy el Sol pasa por el anillo!</b> Desde la cabecera, el disco se mete en el agujero justo en el horizonte: ese día se arregla el reloj.':
   dentro?'Desde la cabecera, por el anillo: hoy el Sol '+(dAng(ao,fin)<=dAng(ap,fin)?'sale':'se pone')+' <b>dentro del callejón</b>, a '+Math.abs(off).toFixed(1)+'° del anillo.':
   'Desde la cabecera, por el anillo: hoy el Sol '+(dAng(ao,fin)<=dAng(ap,fin)?'sale':'se pone')+' a <b>'+Math.abs(off).toFixed(1)+'° '+(off<0?'a la izquierda':'a la derecha')+'</b> del anillo, fuera del callejón.';
  const prox=(()=>{const vs=new Set();vV.forEach(r=>{for(let d=r[0];d<=r[1];d++)vs.add(d);});if(vs.has(n))return 0;for(let i=1;i<=366;i++){const m=((CL.dia+i)%365)+1;if(vs.has(m))return i;}return null;})();
  $c("lee").innerHTML='<b>Cómo se lee</b> (obra, §101): párate en la cabecera, en línea con el anillo; cuando el Sol se mete en él, empieza o se acaba el día, y el día que entra justo al centro se arregla el reloj. Visto de punta, el Sol se pone dentro del callejón unos días al año: la cuenta regresiva. '+
   (prox===0?'<b>Hoy el Sol está dentro del callejón.</b> ':prox!=null?'Faltan <b>'+prox+' días</b> para que entre al callejón. ':'')+'De día, la sombra del anillo camina por el talud y marca las horas. <span class="nota">Callejón de Xochicalco (51 × 9 m): de punta abarca ±'+SEMI.toFixed(1)+'°; el agujero de 30 cm desde la cabecera, '+(2*AGU).toFixed(2)+'°, y el Sol lo cruza en unos '+(2*AGU/(.25*Math.cos(dec*R))).toFixed(1)+' min. Horizonte plano, sin refracción. Lectura propuesta por la obra; las firmas de las canchas reales son indicios, no resultados confirmados.</span>';}
 function leeLugar(){const v=$c("l").value;if(v!=="x"){CL.lat=LUGARES[+v][1];$c("lat").value=CL.lat.toFixed(2);}else CL.lat=+$c("lat").value||0;pinta();}
 $c("l").onchange=leeLugar;$c("lat").oninput=()=>{$c("l").value="x";CL.lat=+$c("lat").value||0;pinta();};
 $c("tipo").onchange=()=>{$c("librebox").hidden=$c("tipo").value!=="libre";pinta();};$c("eje").oninput=pinta;
 $c("dia").oninput=()=>{CL.dia=+$c("dia").value;pinta();};
 const hoyN=()=>{const f=fromJ(hoyJ);return Math.min(364,Math.round((Date.UTC(f.y,f.m-1,f.d)-Date.UTC(f.y,0,1))/864e5));};
 $c("hoy").onclick=()=>{CL.dia=hoyN();$c("dia").value=CL.dia;pinta();};
 $c("play").onclick=()=>{if(CL.play){clearInterval(CL.play);CL.play=null;$c("play").textContent="▶ Recorrer el año";return;}
  $c("play").textContent="⏸ Pausa";CL.play=setInterval(()=>{CL.dia=(CL.dia+1)%365;$c("dia").value=CL.dia;pinta();},120);};
 $c("gps").onclick=()=>{if(!navigator.geolocation){$c("como").textContent="Este aparato no da la ubicación.";return;}
  navigator.geolocation.getCurrentPosition(p=>{$c("l").value="x";CL.lat=p.coords.latitude;$c("lat").value=CL.lat.toFixed(2);pinta();},()=>{$c("como").textContent="No se pudo leer tu ubicación; escribe la latitud.";});};
 window.CANCHA={lat:()=>CL.lat,eje,lugar:()=>$c("l").value};
 let anim=null;const p0=PINTA.canchas;PINTA.canchas=function(){p0&&p0();if(!anim){CL.dia=hoyN();$c("dia").value=CL.dia;leeLugar();anim=setInterval(()=>{if(!$("t-canchas").hidden&&!CL.play)pinta();},120);}};
})();
/* ========================= TU DÍA EN NUESTROS LIBROS =========================
   Una probada de los cuatro libros de Corazón de Obsidiana (Zenodo, doi:10.5281/zenodo.25073809):
   pocas líneas por sección y un enlace al libro, en la página de donde sale. */
// corta un texto a sus primeras oraciones, sin pasar de «max» letras (salvo que la primera ya sea más larga)
const corta=(t,max)=>{const f=t.match(/[^.!?…]+[.!?…]+[»”)]*\s*/g)||[t];let r="";for(const x of f){if(r&&(r+x).length>max)break;r+=x;}return r.trim();};
const PDF={lugar:"El_lugar_donde_uno_se_vuelve_divino",tlilli:"In_tlilli_in_tlapalli",ce:"Ce_Acatl_El_camino_de_la_serpiente_emplumada"};
const leer=(b,p,txt)=>'<a href="libros/'+PDF[b]+'.pdf#page='+p+'" target="_blank" rel="noopener">'+txt+' ›</a>';
const preg1=t=>{const m=t.match(/¿[^?]+\?/),r=m?m[0]:t.replace(/^Pregúntate:\s*/,"");return r.replace(/^(¿?)(.)/,(x,q,c)=>q+c.toUpperCase());};
const nota=t=>'<p class="nota">'+t+'</p>';
/* ---- Ce Ácatl: un capítulo por trecena (apéndice A). Cada quien empieza cuando quiere; se guarda en este aparato.
   CE = {i: primer día de la primera trecena, r: primeros días de las trecenas que repiten el capítulo anterior} */
let CE=null;try{CE=JSON.parse(localStorage.getItem("ceCamino")||"null");}catch(e){}
const ceGuarda=v=>{CE=v;try{v==null?localStorage.removeItem("ceCamino"):localStorage.setItem("ceCamino",JSON.stringify(v));}catch(e){}};
function ceAcatl(J,dt){const t0=J-(dt-1),C=LIBRO.ce,esc=x=>x.replace(/</g,"&lt;");
 const bt=(a,txt)=>'<button class="b ceb" data-ce="'+a+'" data-ceJ="'+J+'">'+txt+'</button> ';
 if(CE==null)return '<details class="ce"><summary>🎋 <b>Ce Ácatl</b>: un capítulo por trecena</summary><p>El libro se camina un capítulo cada trece días. Si empiezas hoy, aquí verás cada día lo que te toca.</p><p>'+bt("ini","Empezar en esta trecena")+'</p>'+nota('✦ <i>Ce Ácatl</i>, apéndice A · '+leer("ce",278,"cómo se camina"))+'</details>';
 const n=Math.round((t0-CE.i)/13)-CE.r.filter(x=>x<=t0).length,repite=CE.r.includes(t0),yaRep=CE.r.includes(t0+13),finJ=CE.i+13*(36+CE.r.length)-1;
 if(n<0||n>=C.length)return '<details class="ce"><summary>🎋 <b>Ce Ácatl</b>: '+(n<0?'tu camino empieza el '+fecha(CE.i):'terminaste las 36 trecenas el '+fecha(finJ))+'</summary><p>'+bt("ini","Empezar en esta trecena")+bt("borra","Quitar mi inicio")+'</p></details>';
 const K=C[n],E=K.ej[Math.max(0,dt-2)%K.ej.length],may=x=>x[0].toUpperCase()+x.slice(1);
 let cuerpo;
 if(dt===12)cuerpo='<p><b>Para tu cuaderno.</b> '+K.cu.map(esc).join(' ')+'</p>';
 else if(dt===13)cuerpo='<p><b>Escoge una para quedártela:</b> '+K.ej.map(e=>e.n).join('; ')+'.</p>';
 else cuerpo='<p><b>'+(dt===1?'Lo que viene':'Ejercicio')+': '+esc(may(E.n))+'.</b> '+esc(corta(E.p[0],170))+'</p>';
 return '<details class="ce"'+(dt===1?' open':'')+'><summary>🎋 <b>Ce Ácatl</b> · capítulo '+(n+1)+': <b>'+K.t+'</b>'+(repite?' (otra vez)':'')+' · día '+dt+' de 13</summary>'+
  '<p><b>Hoy:</b> '+LIBRO.ritmo[dt-1]+'.</p>'+
  '<p class="cita">'+esc(corta(K.pal,200))+' <span>La palabra del padre</span></p>'+cuerpo+
  nota('✦ <i>Ce Ácatl</i>, p. '+K.pag+' · '+leer("ce",K.pag,"leer el capítulo"))+
  '<p>'+bt("rep",yaRep?"No repetir":"Repetir este capítulo")+bt("ini","Empezar aquí")+bt("borra","Quitar")+'</p></details>';}
document.addEventListener("click",e=>{const b=e.target.closest("[data-ce]");if(!b)return;const J=+b.dataset.cej,a=b.dataset.ce;
 const o=dia(J),dt=mod(o.p-1,13)+1,t0=J-(dt-1);
 if(a==="ini")ceGuarda({i:t0,r:[]});else if(a==="rep"){const r=CE.r.includes(t0+13)?CE.r.filter(x=>x!==t0+13):CE.r.concat(t0+13);ceGuarda({i:CE.i,r:r});}else ceGuarda(null);
 document.querySelectorAll(".codx[data-j]").forEach(d=>{const w=document.createElement("div");w.innerHTML=codices(+d.dataset.j);d.replaceWith(w.firstChild);});
 const nb=document.querySelector('.codx[data-j="'+J+'"] details.ce');if(nb)nb.open=true;});
/* ---- el panel */
codices=function(J){const o=dia(J),p=o.p,k=Math.floor((p-1)/13),s0=(13*k)%20,g=mod(o.D+8,9)+1,dt=mod(p-1,13)+1,S=LIBRO.sig[o.s],N=LIBRO.noches[g-1],D13=LIBRO.dia13[o.n-1],G=(LIBRO.signo||[])[o.s];
 let h='<div class="codx" data-j="'+J+'"><b>📜 Tu día en nuestros libros</b>';
 // la veintena: In tlilli in tlapalli
 if(o.fuego){h+='<details open><summary>🔥 Trecena del Fuego Nuevo · día '+(o.w+1)+' de 13 · [P]</summary><p>◇ Trece días fuera de las veintenas: el año se ata y se enciende el fuego nuevo.</p>'+nota('◇ Pensamos · es propuesta de la obra, no testimonio de las fuentes.')+'</details>';}
 else if(o.x>=360){const M=LIBRO.nem,d=o.x-359;
  h+='<details open><summary>⏳ <b>Nemontemi</b> · día '+d+' de 5: '+M.sentido+'</summary><p>'+corta(d===5?M.cierre:M.dias[d-1],220)+'</p>'+
   '<p class="cita">«'+M.consejo+'» <span>'+M.fuente+'</span></p><p class="preg">'+preg1(M.cuaderno)+'</p>'+
   nota('✦ <i>In tlilli in tlapalli</i>, p. '+M.pag+' · '+leer("tlilli",M.pag,"seguir leyendo"))+'</details>';}
 else{const V=LIBRO.vein[o.v],d=o.dv+1,T=V.tramos.find(t=>d>=t[0]&&d<=t[1]);
  h+='<details open><summary>🗓️ <b>'+V.n+'</b>: '+V.sentido+' · '+(o.dv===0?'asiento (lugar 0)':'lugar '+o.dv)+' de la veintena</summary>'+
   (T?'<p><b>'+T[2][0].toUpperCase()+T[2].slice(1)+'.</b> '+corta(d===20&&V.cierre?V.cierre[0].toUpperCase()+V.cierre.slice(1):T[3],200)+'</p>':'')+
   '<p class="cita">«'+V.consejo+'» <span>'+V.fuente+'</span></p><p class="preg">'+preg1(V.cuaderno)+'</p>'+
   nota('✦ <i>In tlilli in tlapalli</i>, p. '+V.pag+' · '+leer("tlilli",V.pag,"seguir leyendo"))+'</details>';}
 // el número y el signo: El lugar donde uno se vuelve divino (los 260 días son los 13 números por los 20 signos)
 {const U=(LIBRO.num||[])[o.n-1],NUM=["uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve","diez","once","doce","trece"][o.n-1];
  const pal=t=>new Set(t.toLowerCase().match(/[a-záéíóúñ]{5,}/g)||[]),repite=(a,b)=>{const A=pal(a),B=pal(b);let c=0;A.forEach(w=>{if(B.has(w))c++;});return A.size&&c/A.size>0.3;};
  const ens=G?corta(G.ens[0],160):'';
  const rep=G?corta((G.pens.join(' ').match(/[^.!?…]+[.!?…]+[»”)]*\s*/g)||[]).filter(t=>!/pertenece|^\s*Sus? acompañantes?|^\s*Su acompañante/.test(t)).join(''),210):'';
  h+='<details open><summary>'+EMO[o.s]+' <b>'+o.n+' '+SIG[o.s]+'</b>: '+NUM+' y '+S[0].toLowerCase().replace(/, .*/,'')+' · trecena de 1 '+SIG[s0]+', día '+dt+'</summary>'+
   (U?'<p><b>El '+o.n+'.</b> '+U.sig+'</p>':'')+
   (rep?'<p><b>'+SIG[o.s]+', '+S[0].toLowerCase().replace(/, .*/,'')+'.</b> '+rep+'</p>':'')+
   (S[3]&&S[4]?'<p class="cuerpo"><b>En el cuerpo:</b> '+S[3].toLowerCase()+'. <b>En la vida:</b> '+S[4][0].toLowerCase()+S[4].slice(1)+'.</p>':'')+
   (ens&&!repite(ens,rep)?'<p class="preg">✦ '+ens+'</p>':'')+
   nota('◇ 13 números por 20 signos: 260 días. El número da intensidad y dirección al signo. '+(U?U.ave.replace(/^Ave, /,'Ave del '+o.n+', ').replace(/\.$/,'')+'. ':'')+'Patronos: del signo, '+LIBRO.pat[o.s]+'; de la trecena, '+LIBRO.trec[k]+' (varían según la fuente).')+
   nota('<i>El lugar donde uno se vuelve divino</i> · '+leer("lugar",88,"los trece números")+(G?' · '+leer("lugar",G.pag,"el signo"):''))+'</details>';}
 // el camino de Ce Ácatl
 h+=ceAcatl(J,dt);
 // la noche
 h+='<details><summary>🌙 Noche de <b>'+N.senor+'</b>: '+N.consejo+'</summary><p>'+corta(N.practica,170)+'</p>'+
  nota('✦ <i>El lugar donde uno se vuelve divino</i>, «Las Nueve Noches», p. '+N.pag+' · '+leer("lugar",N.pag,"seguir leyendo"))+'</details>';
 h+='<p class="apoyo">🌱 Los cuatro libros son libres. <a href="https://www.corazondeobsidiana.com/apoya" target="_blank" rel="noopener">Descárgalos o apoya la libre lectura ›</a></p>';
 return h+'</div>';};
/* ========================= PASO CENITAL CORREGIDO =========================
   Los pasos cenitales del cuaderno v29 salen un día tarde (comprobado contra PyEphem, 1583–2100:
   1025 de 1036 con +1 día). Aquí se recalculan: el día, en hora local media de Teotihuacan (19.69° N, 98.84° O),
   en que la declinación aparente del Sol cruza la latitud. */
{const TXT="El Sol pasa por el cenit en Teotihuacan: al mediodía no hay sombra";
 for(const [J,a] of [...EV]){const f=a.filter(e=>e[1]!==TXT);if(f.length!==a.length){if(f.length)EV.set(J,f);else EV.delete(J);}}
 CENIT.forEach(J=>{const a=EV.get(J)||[];a.push(["🔆",TXT,false]);EV.set(J,a);});}

/* ========================= LOS KATUNES (8 dic 2026) =========================
   Las dos ruedas de katunes de años solares de U k'aajlai k'atunob (Díaz: K20 y K24).
   K20: 13 katunes de 20 años, el 11 Ajau empieza en 1540 (+260). K24: 13 de 24 años, el 11 Ajau empieza en 1512 (+312).
   Se cuentan por años, como en el libro. */
const KAT_SEQ=[11,9,7,5,3,1,12,10,8,6,4,2,13];
const KAT_MAY=["","Jun","Kabil","Osh","Kan","Jo","Wak","Uuk","Washak","Bolon","Lajun","Buluk","Lajka","Oshlajun"];
const KAT_LIB={2020:{t:"Los katunes que se traslapan",q:["¿De dónde viene el agua que tomas, y qué vas a hacer este año para cuidarla, aunque sea en tu calle?","De lo que llega a tu vida con el modelo de otros, ¿qué vas a recibir y qué no, para que florezca también lo tuyo?","¿Qué grieta de tu familia o de tu comunidad vas a empezar a cerrar antes de 2040?"]},
 2040:{t:"El juicio de la rueda",q:["En el 13 Ajaw se mide la cuenta entera. ¿Qué cuenta de tu vida quieres tener en orden para 2040, y qué vas a empezar a pagar desde ahora?","¿Qué cosa que hoy se compra debería ser de todos, y qué harías con otros para que lo sea?"]}};
function katunes(Y){const f20=Math.floor((Y-1540)/20),f24=Math.floor((Y-1512)/24),i20=mod(f20,13),i24=mod(f24,13),a20=1540+20*f20,a24=1512+24*f24;
 return {k20:KAT_SEQ[i20],i20,a20,b20:a20+20,k24:KAT_SEQ[i24],i24,a24,b24:a24+24,lib:KAT_LIB[a20]||null};}
const katTxt=k=>k+" Ajaw ("+KAT_MAY[k]+" Ajaw)";
/* en «Ruedas»: las ruedas de los katunes, engranadas como las de arriba y vistas sólo donde se tocan.
   Arriba la rueda de 260 dientes (13 katunes de 20 años), abajo la de 312 (13 katunes de 24). Cada diente es un año;
   engranan diente con diente, así que avanzan un año a la vez. Sus katunes cambian juntos cada 120 años
   (1800, 1920, 2040) y las dos ruedas vuelven a quedar igual cada 1560 años (6 × 260 = 5 × 312). Los tunes, desde el asiento 0. */
(function(){const sec=$("t-ruedas");if(!sec)return;
 const caja=document.createElement("div");caja.className="codx katunes";caja.id="katunes";sec.appendChild(caja);
 const PK=26,W=760,H=400,CY=200,
  A={L:20,a0:1540,col:"#a8561c",f1:"#f3dfc4",f2:"#e6c8a2",id:"k20",ac:180,dir:-1},
  B={L:24,a0:1512,col:"#6a3d9a",f1:"#e8dff2",f2:"#d4c5e8",id:"k24",ac:0,dir:1},NS=[A,B];
 NS.forEach(n=>{n.N=13*n.L;n.R=n.N*PK/(2*Math.PI);n.w=360/n.N;});
 A.c=[W/2,CY-A.R];B.c=[W/2,CY+B.R];
 let armado=false,KY=null;
 function arma(){let s='<svg class="kat-svg" viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="Las ruedas de los katunes, donde engranan">';
  NS.forEach(n=>{const c=n.c,rt=a=>n===A?a-180:a;
   s+='<g id="'+n.id+'B"><path d="'+rueda(c,n.R,n.N,12,n.ac+(n===B?n.w/2:0))+'" fill="'+n.f1+'" stroke="'+n.col+'" stroke-width="1.4"/>';
   let t='';for(let i=0;i<n.N;i++){const a=n.ac+n.dir*i*n.w,k=Math.floor(i/n.L),j=i%n.L;
    s+=sec2(c,n.R-66,n.R-6,a-n.w/2,a+n.w/2,k%2?n.f2:n.f1,j===0?n.col:"#00000022").replace("<path",'<path class="'+n.id+'s" data-i="'+i+'"');
    t+=tx2(c,n.R-20,a,j,12,"#3d3128",rt(a),'font-family="system-ui" class="'+n.id+'d" data-i="'+i+'"');
    if(j===Math.floor(n.L/2))t+=tx2(c,n.R-48,a-n.dir*n.w/2,KAT_SEQ[k]+" Ajaw",16,n.col,rt(a),'font-family="Georgia" font-weight="bold"');}
   s+=t+'</g>';});
  s+='<rect x="0" y="0" width="'+W+'" height="46" fill="#fffaf0" opacity=".9"/><rect x="0" y="'+(H-46)+'" width="'+W+'" height="46" fill="#fffaf0" opacity=".9"/>';
  s+='<text id="k20t1" x="'+(W/2)+'" y="22" text-anchor="middle" font-family="Georgia" font-size="18" font-weight="bold" fill="#a8561c"></text>';
  s+='<text id="k20t2" x="'+(W/2)+'" y="40" text-anchor="middle" font-family="system-ui" font-size="12.5" fill="#4a4038"></text>';
  s+='<text id="k24t1" x="'+(W/2)+'" y="'+(H-26)+'" text-anchor="middle" font-family="Georgia" font-size="18" font-weight="bold" fill="#6a3d9a"></text>';
  s+='<text id="k24t2" x="'+(W/2)+'" y="'+(H-8)+'" text-anchor="middle" font-family="system-ui" font-size="12.5" fill="#4a4038"></text>';
  s+='<text class="kat-lado" x="14" y="'+(CY+5)+'" font-family="system-ui" font-size="13" fill="#6b5d45">◀ antes</text><text class="kat-lado" x="'+(W-14)+'" y="'+(CY+5)+'" text-anchor="end" font-family="system-ui" font-size="13" fill="#6b5d45">después ▶</text>';
  s+='</svg>';
  caja.innerHTML='<b>🪶 Las ruedas de los katunes</b><div style="text-align:center">'+s+'</div>'+
   '<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0"><button data-ky="-20">◀ 20 años</button><button data-ky="-1">◀ 1 año</button><button data-ky="0">Hoy</button><button data-ky="1">1 año ▶</button><button data-ky="20">20 años ▶</button><button data-ky="120">120 años ▶</button></div>'+
   '<div id="kat-txt"></div>'+
   '<p class="nota">Así engranan: cada diente es un año. Arriba, la rueda de 260 años: 13 katunes de 20. Abajo, la de 312: 13 katunes de 24. Se tocan diente con diente, así que avanzan un año a la vez; donde se tocan se lee el año. Sus katunes cambian juntos cada 120 años (1800, 1920, 2040), y las dos ruedas vuelven a quedar como hoy cada 1560 años (6 vueltas de 260 = 5 de 312). Los tunes se cuentan desde el asiento 0. Giran con la fecha de los engranes de arriba: prueba «+1 atado» o «que caminen».</p>'+
   '<p class="nota">De <i>U k’aajlai k’atunob. La memoria de los katunes</i>, siguiendo las ruedas K20 y K24 de Frank Díaz. Se cuentan por años, como en el libro.</p>';
  caja.querySelectorAll("[data-ky]").forEach(b=>b.onclick=()=>{if(typeof G!=="object"||typeof giraG!=="function")return;const n=+b.dataset.ky;
   G.J=n===0?hoyJ:G.J+Math.round(n*365.2425);giraG(true);});
  const ajusta=()=>{const v=caja.querySelector(".kat-svg"),m=innerWidth<=700;if(v)v.setAttribute("viewBox",m?(W/2-200)+" 0 400 "+H:"0 0 "+W+" "+H);
   caja.querySelectorAll(".kat-lado").forEach(e=>e.style.display=m?"none":"");};ajusta();addEventListener("resize",ajusta);
  armado=true;}
 const rot=(el,a,cx,cy)=>{if(el)el.setAttribute("transform","rotate("+a.toFixed(3)+" "+cx+" "+cy+")");};
 function textos(Y){const K=katunes(Y);
  NS.forEach(n=>{const a=n===A?K.a20:K.a24,k=n===A?K.k20:K.k24,ki=n===A?K.i20:K.i24,i=mod(Y-n.a0,n.N),j=Y-a;
   $(n.id+"t1").textContent=Y+" · "+k+" Ajaw · tun "+j;$(n.id+"t2").textContent="Rueda de "+n.N+" años (13 katunes de "+n.L+") · este katún: "+a+"–"+(a+n.L);
   caja.querySelectorAll("."+n.id+"s").forEach(p=>{const ii=+p.dataset.i,on=ii===i;p.classList.toggle("hoy",on);p.setAttribute("fill-opacity",Math.floor(ii/n.L)===ki||on?1:.5);});
   caja.querySelectorAll("."+n.id+"d").forEach(e=>e.setAttribute("font-weight",+e.dataset.i===i?"bold":"normal"));});
  $("kat-txt").innerHTML='<p><span style="color:#a8561c">●</span> <b>Rueda de 20 años</b>: en '+Y+' corre el katún <b>'+katTxt(K.k20)+'</b>, de '+K.a20+' a '+K.b20+'. Trece katunes de 20 años hacen 260 años: la cuenta de los días, con cada día de veinte años.</p>'+
   '<p><span style="color:#6a3d9a">●</span> <b>Rueda de 24 años</b>: corre el katún <b>'+katTxt(K.k24)+'</b>, de '+K.a24+' a '+K.b24+'. Trece katunes de 24 años hacen 312 años.</p>'+
   '<p>Los katunes se nombran por el día Ajaw (Xóchitl) en que terminan y van bajando de dos en dos: 11, 9, 7, 5, 3, 1, 12, 10, 8, 6, 4, 2, 13.'+(K.lib?' En el libro, este tiempo se llama <i>«'+K.lib.t+'»</i>.':'')+'</p>';}
 function pon(Jf){if(!armado)arma();const J=Math.floor(Jf),fr=Jf-J,f=fromJ(J),Nd=bisiesto(f.y)?366:365,Yf=f.y+(doy(f.y,f.m,f.d)+fr)/Nd;
  NS.forEach(n=>{const t=Yf-n.a0-0.5;rot($(n.id+"B"),-n.dir*t*n.w,n.c[0],n.c[1]);});   // a medio año el diente queda justo donde se tocan
  const Y=Math.floor(Yf);if(KY!==Y){KY=Y;textos(Y);}}
 if(typeof ponG==="function"){const p0=ponG;ponG=function(J,fr){p0.apply(this,arguments);try{pon(J+(fr||0));}catch(e){}};}
 let entro=false;   // al abrir «Ruedas», llegan girando desde un katún atrás
 const p0=PINTA.ruedas;PINTA.ruedas=function(){if(p0)p0.apply(this,arguments);try{const J=typeof G==="object"&&G.Jv!=null?G.Jv:hoyJ;
   if(!entro&&typeof tween==="function"){entro=true;tween("kat",J-7305,J,(Ji,x)=>pon(Ji+x));}else pon(J);}catch(e){}};
 try{pon(hoyJ);}catch(e){}})();
/* el katún, resumido, en «Tu día en nuestros libros» (los desplegables del día) */
{const c0=codices;codices=function(J){const h=c0(J),K=katunes(fromJ(J).y);
 let d='<details><summary>🪶 <b>Katún '+katTxt(K.k20)+'</b> · '+K.a20+'–'+K.b20+' · y '+K.k24+' Ajaw de la rueda de 24 ('+K.a24+'–'+K.b24+')</summary>';
 if(K.lib){const q=K.lib.q[mod(J,K.lib.q.length)];d+='<p><i>«'+K.lib.t+'»</i>. '+q+'</p>';}
 d+='<p class="nota">Rueda de 20 años y rueda de 24, de <i>U k’aajlai k’atunob</i>. Las ruedas completas están en «Ruedas».</p></details>';
 const i=h.lastIndexOf('</div>');return i<0?h+d:h.slice(0,i)+d+h.slice(i);};}
