// Parametric surface. The three markers double as shortcuts to the work filters.
(()=>{
  const cv=document.querySelector('#land'), ctx=cv.getContext('2d'), holder=cv.parentNode;
  const motion=document.querySelector('#motion'),pref=matchMedia('(prefers-reduced-motion: reduce)');
  const pins=Array.from(holder.querySelectorAll('.point'));
  pins.forEach(el=>el.querySelector('i').dataset.text=el.dataset.title);
  let dark=false,run=!pref.matches,onScreen=false,frame=0,last=0,t=0,dx=0,dy=0,mx=0,my=0,w=0,h=0;
  const cols=144,rows=90, stride=cols+1, count=stride*(rows+1);
  const xx=new Float32Array(count), yy=new Float32Array(count), zz=new Float32Array(count);
  const g=a=>Math.exp(-a*a);
  function render(){
    if(!w)return;
    let c=ctx;
    const color=dark?'108,151,255':'28,77,249',paper=dark?'13,20,34':'248,251,255';
    c.clearRect(0,0,w,h);
    c.save();c.scale(w/900,h/560);
    let wave=Math.sin(t*.55),breathe=Math.sin(t*.65+.8);
    for(let j=0,i=0;j<=rows;j++){
      const v=j/rows;
      const a=g((v-.28)/.245),b=g((v-.68)/.23),f=g((v-.8)/.27);
      for(let k=0;k<=cols;k++,i++){
        const u=k/cols;
        let x=-150+u*1360-(v-.5)*223;
        const p=x+dx*36+wave*18;
        const z=(199+dy*12+breathe*10)*a*g((p-570+125*(v-.3))/150)
          +(124-wave*15)*b*g((p-283+134*(v-.67))/140)
          +(139+breathe*18)*f*g((p-802-110*(v-.8))/195)
          +40*Math.sin(.011*p+v*5.7+t*.48)*Math.sin(v*Math.PI)
          +16*Math.sin(.015*p-5.7*v-t*.23);
        xx[i]=x;yy[i]=282+v*229+(.6-u)*99-z;zz[i]=z;
      }
    }
    for(let j=0;j<rows;j++){
      const v=j/rows, i0=j*stride;
      const fade=Math.min(1,v*6+.07, (1-v)*5);
      c.beginPath();c.moveTo(xx[i0],yy[i0]);
      for(let i=i0+1;i<i0+stride;i++)c.lineTo(xx[i],yy[i]);
      for(let i=i0+2*stride-1;i>=i0+stride;i--)c.lineTo(xx[i],yy[i]);
      c.closePath();c.fillStyle='rgba('+paper+','+fade*.58+')';c.fill();
      c.beginPath();c.moveTo(xx[i0],yy[i0]);
      for(let i=i0+1;i<i0+stride;i++)c.lineTo(xx[i],yy[i]);
      c.strokeStyle='rgba('+color+','+(fade*(.69+.14*Math.cos(14*v)))+')';c.lineWidth=.94;c.stroke();
      c.beginPath();
      for(let i=i0;i<i0+stride;i++){c.moveTo(xx[i],yy[i]);c.lineTo(xx[i+stride],yy[i+stride])}
      c.lineWidth=.72;c.strokeStyle='rgba('+color+','+fade*.54+')';c.stroke();
      c.fillStyle='rgba('+color+','+fade*.91+')';
      for(let i=i0;i<i0+stride;i+=2){if(xx[i]<0||xx[i]>900)continue;
        let d=.85+Math.max(zz[i],0)*.005;c.fillRect(xx[i]-d/2,yy[i]-d/2,d,d)}
    }
    c.restore();
    const points=[[.32,.63,62],[.603,.295,48],[.835,.737,76]];
    points.forEach(([u,v,stem],i)=>{
      const x=u*900, row=Math.round(rows*v), col=Math.round((x+150+(v-.5)*223)*cols/1360);
      const y=yy[row*stride+col]*h/560;
      let line=Math.max(8,Math.min(stem*h/560,y-(w<490?44:80)));
      pins[i].style.cssText='left:'+u*100+'%;top:'+(y-line)+'px;--stem:'+line+'px';
    });
  }
  function size(){const box=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
    w=box.width;h=box.height;cv.width=w*d;cv.height=h*d;ctx.setTransform(d,0,0,d,0,0);
    dark=document.documentElement.dataset.theme==='dark';render()}
  function tick(now){
    if(!run||!onScreen||document.hidden){frame=0;return}
    if(now-last>=40 && !holder.querySelector('.point:hover,.point:focus-visible')){t+=Math.min((now-last)/1000,.08);last=now;dx+=(mx-dx)*.085;dy+=(my-dy)*.085;render()}
    frame=requestAnimationFrame(tick)
  }
  function start(){if(!frame&&run&&onScreen&&!document.hidden)frame=requestAnimationFrame(tick)}
  function sync(){
    motion.innerHTML=icon(run?'Pause':'Play'); motion.title=run?'Pause animation':'Play animation';
    motion.setAttribute('aria-label',motion.title);start()
  }
  motion.onclick=()=>{run=!run;sync()};
  pref.addEventListener('change',()=>{run=!pref.matches;sync()});
  new IntersectionObserver(([e])=>{onScreen=e.isIntersecting;start()}).observe(holder);
  new ResizeObserver(size).observe(cv);
  new MutationObserver(size).observe(document.documentElement,{attributeFilter:['data-theme']});
  document.addEventListener('visibilitychange',start);
  holder.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=2*(e.clientX-r.x)/w-1;my=1-2*(e.clientY-r.y)/h});
  holder.onpointerleave=()=>{mx=my=0};
  sync();size();
})();
