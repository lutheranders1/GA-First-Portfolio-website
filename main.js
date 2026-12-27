'use strict';
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const nav=$('#nav'), menu=$('#mobile'),theme=$('#theme'),cards=$('#cards'),modal=$('#detail');
function themeButton(){
  const dark=document.documentElement.dataset.theme==='dark';
  theme.innerHTML=icon(dark?'Sun':'Moon');
  theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
}
themeButton();
theme.onclick=()=>{
 const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
 document.documentElement.dataset.theme=next;themeButton();try{localStorage.setItem('la-color',next)}catch{}
};
function toggleMenu(open){
 menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');menu.innerHTML=icon(open?'X':'Menu');
 nav.classList.toggle('open',open)
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&nav.classList.contains('open'))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
function position(){
 const ids=['work','experience','about','contact'];
 const current=ids.filter(id=>document.getElementById(id).getBoundingClientRect().top<=150).pop();
 for(const a of $$('nav a'))a.classList.toggle('active',a.hash==='#'+current)
}
window.addEventListener('scroll',position,{passive:true});position();
$('#year').textContent=new Date().getFullYear();
let copyTimer;
$('#copy').onclick=async()=>{
  const address='lutheranders@gmail.com';
  try{await navigator.clipboard.writeText(address);$('#copied').textContent='Copied';$('#copy').innerHTML=icon('Check')}
  catch{const s=window.getSelection();s.selectAllChildren($('.contactbar a'));$('#copied').textContent='Select Copy to copy the email.'}
  clearTimeout(copyTimer);copyTimer=setTimeout(()=>{$('#copied').textContent='';$('#copy').innerHTML=icon('Copy')},3500)
};
let filter='all',more=false;
const visuals={
 dispatch:'<canvas width="820" height="510" data-map="road"></canvas>',
 store:'<img src="assets/shop.jpg" alt="">',
 performance:'<div class="micro"><div class="mTitle">Weekly productivity<span>Last 8 weeks</span></div><b>94.2%</b><em>+6.4%</em><canvas width="680" height="240" data-map="chart"></canvas></div>',
 watch:'<div class="cinema">'+icon('Clapperboard')+'uWatch</div>',
 counts:'<div class="sqlArt"><b>SELECT</b> job_id,<br>&nbsp; <i>COUNT</i>(*) <b>AS</b> rows<br><b>FROM</b> work_orders<br><b>GROUP BY</b> job_id<br><b>HAVING</b> <i>COUNT</i>(*) &gt; 1</div>',
 notifications:'<div class="flow">'+icon('FileText')+'<span></span>'+icon('Mail')+'<span></span>'+icon('CircleCheck')+'</div>',
 task:'<div class="micro tasks"><b>My tasks</b><span>'+icon('CircleCheck')+'Review the brief</span><span>'+icon('CircleCheck')+'Test the API</span><span>'+icon('CircleCheck')+'Publish changes</span></div>',
 diner:'<div class="food">Danny’s<br>Diner</div>',
 heat:'<canvas width="820" height="510" data-map="heat"></canvas>'
};
const tags=p=>'<span class="tags">'+p.tools.map(v=>'<span>'+v+'</span>').join('')+'</span>';
function draw(){
 let list=projects.filter(p=>filter==='all'||filter===p.type);
 const visible=filter==='all'&&!more?list.slice(0,6):list;
 cards.innerHTML=visible.map(p=>'<button class="tile" data-open="'+p.id+'" aria-label="Open '+p.title+' case study"><span aria-hidden="true" class="visual '+p.id+'">'+visuals[p.id]+'</span><span class="meta">'+icon(areas[p.type][1])+areas[p.type][0]+'</span><strong>'+p.title+'</strong><span class="desc">'+p.short+'</span>'+tags(p)+'</button>').join('');
 $('#status').textContent=visible.length+' projects shown';
 $('#more').hidden=filter!=='all'||list.length<=6;
 $('#more').innerHTML=more?'Show fewer projects '+icon('Minus'):'Show all '+list.length+' projects '+icon('Plus');
 $$('canvas[data-map]').forEach(paint);
}
function select(which){
 filter=which;more=false;
 for(const b of $$('.filters button'))b.setAttribute('aria-pressed',String(b.dataset.filter===which));
 draw()
}
for(const b of $$('[data-filter]'))b.onclick=()=>{
 select(b.dataset.filter);
 if(b.classList.contains('point')){$('#work').scrollIntoView();$('.filters [aria-pressed=true]').focus({preventScroll:true})}
};
$('#more').onclick=()=>{more=!more;draw();if(more){const q=cards.children[6];q.focus({preventScroll:true});q.scrollIntoView({block:'start'})}else{$('#work').scrollIntoView()}};
function paint(cv){
 const c=cv.getContext('2d'),w=cv.width,h=cv.height;
 let seed=71;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const path=(pts,col,l=1)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.lineWidth=l;c.strokeStyle=col;c.stroke()};
 function dot(x,y,r,fill){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill()}
 if(cv.dataset.map==='chart'){
   for(let y=20;y<240;y+=54)path([[0,y],[w,y]],'#e9edf6',2);
   const pts=[175,156,161,131,142,98,85,112,79,60,75,40,53,22].map((y,i)=>[i*51+6,y]);
   const fill=c.createLinearGradient(0,20,0,h);fill.addColorStop(0,'#4b71ff66');fill.addColorStop(1,'#4b71ff00');
   path(pts,'#254ef4',6);c.lineTo(w,h);c.lineTo(0,h);c.fillStyle=fill;c.fill();dot(567,40,24,'#315bff33');dot(567,40,13,'white');dot(567,40,9,'#244af9');return
 }
 let heat=cv.dataset.map==='heat';
 c.fillStyle=heat?'#36244e':'#081933';c.fillRect(0,0,w,h);
 c.save();c.translate(360,190);c.rotate(-.4);
 for(let i=-24;i<=24;i++){
  for(let j=-33;j<=33;j++){
   let x=i*39,y=j*21;c.fillStyle='rgba(152,182,236,'+(.05+.13*rand())+')';c.fillRect(x,y,35,18);
   c.fillStyle=heat?'#36244e':'#091931';c.fillRect(x+4,y+3,28,11);c.fillRect(x+6+rand()*14,y,3,15)
  }
 }
 for(let i=-10;i<10;i++){path([[i*117-2,-580],[i*117-2,660]],'#7589ab61',3);path([[-720,i*105-2],[810,i*105-2]],'#7589ab61',3)}
 c.restore();
 for(let i=0;i<9;i++){let x=rand()*980,y=rand()*510;c.beginPath();c.moveTo(x-680,y+300);c.bezierCurveTo(x-26,y-220,x-90,y+190,x+450,y-280);c.strokeStyle='#8fa6cf50';c.lineWidth=4;c.stroke()}
 if(heat){
  for(const [x,y,r] of [[437,107,320],[230,300,313],[687,425,265]]){const grad=c.createRadialGradient(x,y,14,x,y,r);['#ffe994ec','#ff8450bb','#ec295478','#ce217000'].forEach((s,i)=>grad.addColorStop(i/3,s));dot(x,y,r,grad)}
  return
 }
 c.beginPath();c.moveTo(-5,145);c.bezierCurveTo(63,307,340,270,477,557);c.lineWidth=62;c.strokeStyle='#061329';c.stroke();
 const route=[[88,344],[186,303],[164,251],[302,192],[342,289],[449,243],[428,192],[532,147],[568,233],[678,185],[650,115],[729,82]];
 c.lineJoin='round';c.lineCap='round';c.shadowColor='#277dff';c.shadowBlur=21;path(route,'#1861ff',13);path(route,'#70d6ff',5);
 [0,3,5,7,9,11].forEach(i=>{let [x,y]=route[i];dot(x,y,22,'#427fff60');dot(x,y,12,'white');dot(x,y,7,'#2178ff')});
}
draw();

// The demos run in isolation. User input stays in the dialog and is only inserted as text.
const money=(n,digits=0)=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:digits,maximumFractionDigits:digits});
const num=n=>n.toLocaleString('en-US');
const metrics=items=>'<div class="results">'+items.map(([key,val])=>'<div><small>'+key+'</small><strong>'+val+'</strong></div>').join('')+'</div>';
const table=(labels,rows)=>'<table><thead><tr>'+labels.map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
function choices(el,label,names,callback){
 el.innerHTML='<div class="seg" role="group" aria-label="'+label+'">'+names.map(n=>'<button type="button">'+n+'</button>').join('')+'</div>';
 const btns=$$('button',el);
 btns.forEach((b,i)=>b.onclick=()=>{btns.forEach(other=>other.setAttribute('aria-pressed',String(other===b)));callback(i)});
 btns[0].click()
}
function ranges(el,config,update){
 const controls=config.map(([name,min,max,step,start,format])=>{
   const label=document.createElement('label');
   label.innerHTML='<span class="row">'+name+'<output></output></span><input aria-label="'+name+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+start+'">';
   el.append(label);
   return [label.lastElementChild,$('output',label),format||num,start]
 });
 const result=document.createElement('div');result.setAttribute('aria-live','polite');el.append(result);
 function refresh(){
  const values=controls.map(([slider,out,format])=>{out.value=format(+slider.value);slider.setAttribute('aria-valuetext',out.value);return +slider.value});
  result.innerHTML=update(...values)
 }
 controls.forEach(([slider])=>slider.oninput=refresh);
 const reset=document.createElement('button');reset.className='textlink';reset.innerHTML=icon('RotateCcw')+'Reset values';
 reset.onclick=()=>{controls.forEach(([s,,,v])=>s.value=v);refresh()};
 el.append(reset);refresh()
}
const demos={
 dispatch(el){
   ranges(el,[['Jobs per year',10000,200000,5000,75000],['Minutes saved per job',0,12,.5,4],['Labor cost per hour',20,100,5,50,money],['Upfront investment',200000,1200000,25000,750000,money]],(jobs,mins,rate,cost)=>{
    const hours=jobs*mins/60,annual=hours*rate,net=annual*4-cost;
    return metrics([['Annual hours freed',num(Math.round(hours))],['4-year labor value',money(annual*4)],['4-year net value',money(net)]])+
    '<p class="explain">'+(annual&&net>=0?'Break-even after about '+(cost/annual).toFixed(1)+' years.':'The investment does not break even within four years.')+' At this volume and rate, breaking even requires '+(cost*60/(rate*jobs*4)).toFixed(2)+' minutes saved per job.</p>'
   })
 },
 store(el){
  const items=[['Studio headphones',8995,1],['Wireless keyboard',6900,0],['Desk lamp',3450,1]];
  el.innerHTML=items.map(([name,price],i)=>'<section class="row"><div><strong>'+name+'</strong><small>'+money(price/100,2)+' each</small></div><div class="row"><button aria-label="Remove one '+name+'" class="unit">'+icon('Minus')+'</button><output aria-label="'+name+' quantity"></output><button class="unit" aria-label="Add one '+name+'">'+icon('Plus')+'</button></div></section>').join('')+'<section aria-live="polite"></section>';
  function update(){
   let total=0,count=0;
   items.forEach(([,price,qty],i)=>{let r=el.children[i];total+=price*qty;count+=qty;$('output',r).textContent=qty;
   $$('button',r).forEach((b,k)=>{b.disabled=k?qty>=20:!qty;b.onclick=()=>{items[i][2]+=k?1:-1;update()}})});
   const ship=total>=15000||!total?0:795;
   el.lastChild.innerHTML=metrics([['Items',count],['Subtotal',money(total/100,2)],['Shipping',money(ship/100,2)],['Total before tax',money((total+ship)/100,2)]])+'<small>'+(total?'Free shipping from $150.':'Your cart is empty.')+'</small>'
  }
  update()
 },
 performance(el){
  const list=[[[362,18],[418,20],[394,19],[405,18]],[[436,23],[407,23],[394,22],[414,21]]];
  el.innerHTML='<div></div><label>Reporting week<input aria-label="Reporting week" type="range" min="1" max="4" value="4"></label><div aria-live="polite"></div>';
  let yard=0;const range=$('input',el);
  function update(){
    const i=+range.value-1;
    const points=list[0].map((_,j)=>list.reduce(([jobs,days],row,k)=>yard===0||yard===k+1?[jobs+row[j][0],days+row[j][1]]:[jobs,days],[0,0]));
    const [jobs,days]=points[i],rate=jobs/days;
    el.lastChild.innerHTML=metrics([['Week '+(i+1)+' stops',jobs],['Technician-days',days],['Stops per day',rate.toFixed(1)]])+
    '<div class="barlist">'+points.map(([j,d],k)=>'<div class="row" style="font-weight:'+(k===i?700:400)+'">Week '+(k+1)+'<span class="bar"><b style="width:'+j/d*4+'%;opacity:'+(k===i?1:.45)+'"></b></span>'+(j/d).toFixed(1)+'</div>').join('')+'</div><p class="explain">Week '+(i+1)+' was '+Math.abs((rate/20-1)*100).toFixed(1)+'% '+(rate>=20?'above':'below')+' the target of 20 stops per technician-day.</p>'
  }
  choices(el.firstChild,'Service yard',['All yards','North','South'],i=>{yard=i;update()});range.oninput=update
 },
 counts(el){
   el.innerHTML='<div></div><div aria-live="polite"></div>';
   const jobs=[['J101',2],['J102',3],['J103',1],['J104',2]],events=[['J101','Arrival'],['J101','Close'],['J102','Arrival'],['J103','Close'],['J104','Arrival'],['J104','Close']];
   choices(el.firstChild,'Choose join strategy',['Raw join','Group events first'],mode=>{
     const rows=mode?jobs.map(([id,h])=>[id,events.filter(e=>e[0]===id).length,h]):events.map(([id,e])=>[id,e,jobs.find(j=>j[0]===id)[1]]);
     el.lastChild.innerHTML=metrics([['Unique jobs',new Set(rows.map(r=>r[0])).size],['Joined rows',rows.length],['Sum of hours',rows.reduce((a,j)=>a+j[2],0)]])+table(['Job ID',mode?'Event count':'Event','Job hours'],rows)+'<p class="explain">'+(mode?'Each job contributes its hours once. The total now matches the original four jobs.':'J101 and J104 each have two events. The raw join counts their hours twice. Try grouping the events before the join.')+'</p>';
     if(!mode)$$('tbody tr',el).forEach(r=>{if(['J101','J104'].includes(r.cells[0].textContent))r.classList.add('flag')})
   })
 },
 watch(el){
   el.innerHTML='<form><label>Film title<input name="movie" required maxlength="80" value="The Last Screening" pattern=".*[^ ].*"></label><label>Your review<textarea name="review" rows="2" maxlength="500" required>I stayed through the credits.</textarea></label><button type="submit" class="btn primary">Save preview</button></form><section aria-live="polite" hidden><small>Saved in this demo</small><strong></strong><p></p></section>';
   const form=$('form',el);
   form.onsubmit=e=>{e.preventDefault();const row=el.lastChild;row.hidden=false;
     const title=form.elements.movie.value.trim(),review=form.elements.review.value.trim();
     if(!title||!review){row.firstChild.textContent='Enter a title and a review.';$('strong',row).textContent='';$('p',row).textContent='';return}
     row.firstChild.textContent='Saved in this demo';$('strong',row).textContent=title;$('p',row).textContent=review;$('button',form).textContent='Update preview'
   }
 },
 notifications(el){
   el.innerHTML='<div></div><div class="dataBox" aria-live="polite"></div>';
   const stages=[['Missing document','Customer','Please send your site plan so we can finish reviewing your request.','Keep the job in the follow-up queue.'],['Ready for review','Service coordinator','The site plan is on file. Please check the request for completeness.','Record the review date and outstanding requirements.'],['Ready to schedule','Customer','Your request has cleared review. Our scheduling team will contact you.','Pass the job to scheduling and close the reminder.']];
   choices(el.firstChild,'Request status',stages.map(s=>s[0]),i=>{const [,who,body,next]=stages[i];el.lastChild.innerHTML='<small>Message to '+who.toLowerCase()+'</small><p>'+body+'</p><hr style="border:0;border-top:1px solid var(--line);margin:12px 0"><small>Team action</small><p>'+next+'</p>'})
 },
 task(el){
   el.innerHTML='<form><label>Task title<input name="title" maxlength="120" placeholder="Add a task" required></label><label>Description<input name="description" placeholder="Optional note" maxlength="250"></label><button class="btn primary">Add task</button></form><section></section><small role="status"></small>';
   const tasks=[{title:'Validate totals',description:'Compare the report with the source.',done:false},{title:'Prepare demo',description:'',done:true}];
   let editing=null;const form=$('form',el),title=form.elements.title,desc=form.elements.description;
   const tally=()=>el.lastChild.textContent=tasks.filter(x=>x.done).length+' of '+tasks.length+' completed';
   function clear(){form.reset();editing=null;$('button',form).textContent='Add task'}
   function refresh(){
     const container=$('section',el);container.replaceChildren();
     tasks.forEach((task,i)=>{
       const r=document.createElement('div');r.className='row';
       r.innerHTML='<label class="entry"><input type="checkbox"><span></span><small></small></label><button class="unit" aria-label="Edit task">'+icon('Pencil')+'</button><button class="unit" aria-label="Delete task">'+icon('Trash2')+'</button>';
       const box=$('input',r);box.checked=task.done;box.onchange=()=>{task.done=box.checked;tally()};
       $('span',r).textContent=task.title;$('small',r).textContent=task.description;
       const [edit,remove]=$$('button',r);edit.setAttribute('aria-label','Edit '+task.title);remove.setAttribute('aria-label','Delete '+task.title);
       edit.onclick=()=>{editing=task;title.value=task.title;desc.value=task.description;$('button',form).textContent='Save changes';title.focus()};
       remove.onclick=()=>{if(task===editing)clear();tasks.splice(i,1);refresh();title.focus()};
       container.append(r)
     });tally()
   }
   form.onsubmit=e=>{e.preventDefault();if(!title.value.trim()){title.focus();return}
    const item={title:title.value.trim(),description:desc.value.trim()};
    if(editing)Object.assign(editing,item);else tasks.push({...item,done:false});clear();refresh();title.focus()};
   refresh()
 },
 diner(el){
  const menu={Curry:15,Ramen:12,Sushi:10},sales=[['A',1,'Ramen'],['A',1,'Curry'],['A',3,'Sushi'],['B',1,'Sushi'],['B',2,'Curry'],['B',3,'Ramen'],['C',3,'Curry']];
  const queries=[
    "SELECT s.customer_id, SUM(m.price) AS spend\nFROM sales AS s\nJOIN menu AS m ON m.product_id = s.product_id\nGROUP BY s.customer_id\nORDER BY s.customer_id;",
    "SELECT customer_id, COUNT(DISTINCT order_date) AS visit_days\nFROM sales\nGROUP BY customer_id\nORDER BY customer_id;",
    "WITH first_day AS (\n  SELECT customer_id, MIN(order_date) AS order_date\n  FROM sales\n  GROUP BY customer_id\n)\nSELECT s.customer_id,\n       STRING_AGG(m.product_name, ', ')\n         WITHIN GROUP (ORDER BY m.product_name DESC) AS items\nFROM sales AS s\nJOIN first_day AS f ON f.customer_id = s.customer_id\n                   AND f.order_date = s.order_date\nJOIN menu AS m ON m.product_id = s.product_id\nGROUP BY s.customer_id\nORDER BY s.customer_id;"
];
  el.innerHTML='<div></div><div aria-live="polite"></div><details><summary>Sample purchases'+icon('Plus')+'</summary>'+table(['Customer','Day','Item','Price'],sales.map(([id,d,n])=>[id,d,n,money(menu[n])]))+'</details>';
  choices(el.firstChild,'Analysis',['Spend','Visit days','First items'],i=>{
    let rows=['A','B','C'].map(id=>{
     let visits=sales.filter(s=>s[0]===id),dates=visits.map(s=>s[1]);
     return [id,[money(visits.reduce((sum,v)=>sum+menu[v[2]],0)),new Set(dates).size,visits.filter(v=>v[1]===Math.min(...dates)).map(v=>v[2]).sort().reverse().join(', ')][i]]
    });
    el.children[1].innerHTML=table(['Customer',['Total spent','Visit days','First-day items'][i]],rows)+'<pre></pre>'; $('pre',el).textContent=queries[i]
  })
 },
 heat(el){
  const zones=[['A',1.5,180],['B',2.0,240],['C',2.4,370],['D',2.8,190],['E',3.1,110]];
  ranges(el,[['Temperature difference (°C)',1,3.5,.1,2,v=>v.toFixed(1)+' °C']],v=>{
    const eligible=zones.filter(z=>z[1]>=v);
    return metrics([['Included zones',eligible.length+' of 5'],['Households',num(eligible.reduce((sum,z)=>sum+z[2],0))]])+table(['Zone','Difference','Homes','Included'],zones.map(([k,t,n])=>[k,t.toFixed(1)+' °C',n,t>=v?'Yes':'No']))
  })
 }
};
function openCase(project){
 const p=project;
 $('#category').textContent=areas[p.type][0]+' / '+p.org;
 const refs=p.links?'<div class="links">'+p.links.map(([label,href])=>'<a class="btn outline" target="_blank" rel="noopener" href="'+GH+href+'">'+icon('Github')+label+'</a>').join('')+'</div>':'';
 const img=p.shot?'<details><summary>Original app screenshot'+icon('Plus')+'</summary><img src="assets/'+p.shot+'" alt="'+p.alt+'"></details>':'';
 $('#detailbody').innerHTML='<h2 id="caseTitle">'+p.title+'</h2>'+tags(p)+'<p class="question">'+p.intro+'</p>'+refs+'<div class="demo"><h3>'+p.demo+'</h3><p class="note">'+p.note+'</p><div id="playground"></div></div><h3>My approach</h3><p>'+p.work+'</p><h3>'+(p.org==='PSEG Long Island'?'Outcome':'Project details')+'</h3><p>'+p.result+'</p><h3>How the demo works</h3><p>'+p.method+'</p>'+img;
 demos[p.id]($('#playground'));
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function route(){
 const key=location.hash.slice(1), p=projects.find(x=>x.id===key);
 if(p){openCase(p);return}
 if(modal.open)modal.close();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-open]');if(!b)return;
 history.pushState({opened:true},'','#'+b.dataset.open);route()
});
function dismiss(){
 if(history.state?.opened){history.back()}
 else{history.replaceState(null,'','#work');modal.close();$('#work').scrollIntoView()}
}
$('#close').onclick=dismiss;
modal.oncancel=e=>{e.preventDefault();dismiss()};
modal.onclick=e=>{if(e.target===modal)dismiss()};
modal.onclose=()=>{if(!modal.open)$('#detailbody').replaceChildren()};
window.addEventListener('hashchange',route);
route();
if(location.hash==='#projects')$('#work').scrollIntoView();
