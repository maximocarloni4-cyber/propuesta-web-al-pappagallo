/* Al Pappagallo: interacciones propias */
(()=>{const{S,$,$$,by,pesos,esc,wa}=F;
// Qué hay cada día (0 = domingo). Se cambia acá
const DIA=[['Domingo en familia','parrillada','Parrilla al centro, pastas para los que no quieren carne y una tabla de postres para todos.'],
['Almuerzo completo','maryland','Plato, bebida, postre y cubierto en un solo precio. Todos los mediodías de la semana, salvo feriados.'],
['Almuerzo completo','frutti','Plato, bebida, postre y cubierto en un solo precio. Todos los mediodías de la semana, salvo feriados.'],
['Almuerzo completo','ossobuco','Plato, bebida, postre y cubierto en un solo precio. Todos los mediodías de la semana, salvo feriados.'],
['Almuerzo completo','sorrentinos','Plato, bebida, postre y cubierto en un solo precio. Todos los mediodías de la semana, salvo feriados.'],
['Cena con banda','medallones','A la noche hay música en vivo mientras cenás. Al mediodía, menú completo.'],
['Sábado de estaca','lomo','El fuego se prende temprano. Vení al mediodía o quedate a cenar.']];
const NOM=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],noche=d=>d===5||d===6,MED=['11:30','12:00','12:30','13:00','13:30','14:00'],NOC=['20:00','20:30','21:00','21:30','22:00'];
const clave=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const cerca=d=>{const n=Math.round((new Date(clave(d)+'T12:00')-new Date(clave(new Date())+'T12:00'))/864e5);return n===0?'Hoy, ':n===1?'Mañana, ':''};
const sem=$('.sem');if(sem){const D=F.dias(7);sem.innerHTML=D.map((d,i)=>`<button type="button" aria-pressed="${!i}" data-i="${i}"><span>${NOM[d.getDay()].slice(0,3)}</span><b>${d.getDate()}</b></button>`).join('');
 const v=i=>{const d=D[i],w=d.getDay(),[t,f,x]=DIA[w];$('#hf').src=F.img(f);const q=cerca(d)+NOM[w]+' '+d.getDate();$('#hq').textContent=q[0].toUpperCase()+q.slice(1);$('#ht').textContent=t;$('#hd').textContent=x;$('#hh').innerHTML='<div><dt>Mediodía</dt><dd>11 a 15 h</dd></div>'+(noche(w)?'<div><dt>Noche</dt><dd>20 a 24 h</dd></div>':'');$('#hr').textContent='Reservar para el '+NOM[w];$('#hr').href='reservar.html#'+clave(d);const e=$('.esc');e.classList.remove('en');void e.offsetWidth;e.classList.add('en')};
 sem.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',sem).forEach(x=>x.setAttribute('aria-pressed',x===b));v(+b.dataset.i)};v(0)}
const rd=$('#rd');if(rd){const D=F.dias(21),h=location.hash.slice(1);let n=2,hora='';rd.innerHTML=D.map((d,i)=>`<button type="button" data-v="${clave(d)}" aria-pressed="${h?clave(d)===h:!i}"><span>${NOM[d.getDay()].slice(0,3)}</span><b>${d.getDate()}</b><small>${d.toLocaleDateString('es-AR',{month:'short'})}</small></button>`).join('');if(!$('[aria-pressed=true]',rd))$('button',rd).setAttribute('aria-pressed',true);
 const dia=()=>new Date(F.val(rd)+'T12:00'),turnos=()=>{const w=dia().getDay(),l=[['Mediodía',MED],...(noche(w)?[['Noche',NOC]]:[])];if(!l.some(x=>x[1].includes(hora)))hora=noche(w)?'21:00':'12:30';$('#rt').innerHTML=l.map(([t,o])=>`<p>${t}</p><div class="op">${o.map(x=>`<button type="button" aria-pressed="${x===hora}" data-h="${x}">${x}</button>`).join('')}</div>`).join('');u()},
 u=()=>{const d=dia(),w=NOM[d.getDay()],f=F.fecha(d);$('#rn').textContent=n;$('#rr').textContent=`${w[0].toUpperCase()+w.slice(1)} ${d.getDate()}, ${hora}`;const lu=F.val($('#rl')),l=lu==='Me da igual'?'salón o deck':lu.toLowerCase(),nm=$('#ro').value.trim();$('#rx').textContent=`Mesa para ${n}, ${l}.${d.getDay()===5&&hora>'19'?' Esa noche hay banda.':''}`;
  $('#rp').innerHTML=F.ped.map(x=>`<li>${esc(by(x.id).n)} <button type="button" data-borra="${x.id}|" aria-label="Sacar ${esc(by(x.id).n)}">Sacar</button></li>`).join('');
  $('#rw').href=wa(`Hola Al Pappagallo! Quiero reservar una mesa.\nDía: ${f}\nHora: ${hora}\nPersonas: ${n}\nLugar: ${l}${nm?'\nA nombre de: '+nm:''}${F.ped.length?'\nQueremos probar: '+F.ped.map(x=>by(x.id).n).join(', '):''}`)};
 rd.addEventListener('elige',turnos);$('#rl').addEventListener('elige',u);$('#rt').onclick=e=>{const b=e.target.closest('[data-h]');if(b){hora=b.dataset.h;turnos()}};$('.st').onclick=e=>{const b=e.target.closest('button');if(b){n=Math.min(40,Math.max(1,n+ +b.dataset.d));u()}};$('#ro').oninput=u;$('form').onsubmit=e=>e.preventDefault();F.cambio(u);turnos();const s=$('[aria-pressed=true]',rd);rd.scrollLeft=s.offsetLeft-rd.offsetLeft-16}
const ft=$('#ft');if(ft){const K=['fa','fv','fc'];$('#fd').min=F.iso(1);const u=()=>{const v=K.map(k=>+$('#'+k).value),t=K.reduce((a,k,i)=>a+v[i]*$('#'+k).dataset.p,0),q=F.val($('#fq')),d=$('#fd').value;ft.textContent=pesos(t);$('#fx').textContent=`${q} para ${v[0]+v[1]+v[2]} personas`;$('#fw').href=wa(`Hola Al Pappagallo! Quiero consultar por un festejo.\nMotivo: ${q}\nGrandes: ${v[0]}\nVegetarianos: ${v[1]}\nChicos: ${v[2]}\nDía: ${d?F.fecha(new Date(d+'T12:00')):'a definir'}\nTotal estimado en la web: ${pesos(t)}`)};
 K.forEach(k=>F.rango($('#'+k),v=>{$('#'+k+'o').textContent=v;u()}));$('#fq').addEventListener('elige',u);$('#fd').oninput=u;$('form').onsubmit=e=>e.preventDefault()}

})();
