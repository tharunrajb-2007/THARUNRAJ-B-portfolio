/* Loader */
(function(){
  var pct=0,fill=document.getElementById("loadFill"),num=document.getElementById("loadPct"),
      loader=document.getElementById("loader");
  var iv=setInterval(function(){
    pct=Math.min(100,pct+Math.random()*16+6);
    fill.style.width=pct+"%";num.textContent=Math.floor(pct);
    if(pct>=100){clearInterval(iv);setTimeout(function(){loader.classList.add("done");
      setTimeout(function(){loader.remove();},1000);},260);}
  },110);
})();

/* Marquee */
(function(){
  var items=["Full Stack Developer","AI & Data Science","Python","React","TJ Tech",
             "Build • Deploy • Inspire","Ramanathapuram"];
  var html=items.map(function(t){return "<span>"+t+" <b>✦</b></span>";}).join("");
  document.getElementById("marquee").innerHTML=html+html;
})();

/* Typing roles */
(function(){
  var roles=["AI & Data Science Student","Full Stack Developer","Python Developer","TJ Tech Creator"];
  var el=document.getElementById("typed"),ri=0,ci=0,del=false;
  function tick(){
    var w=roles[ri];el.textContent=w.slice(0,ci);
    if(!del){ci++;if(ci>w.length){del=true;return setTimeout(tick,1600);}}
    else{ci--;if(ci===0){del=false;ri=(ri+1)%roles.length;}}
    setTimeout(tick,del?38:78);
  }tick();
})();

/* Scroll progress */
addEventListener("scroll",function(){
  var h=document.documentElement;
  document.getElementById("progress").style.width=
    (h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";
},{passive:true});

/* Reveal + bars + counters */
var io=new IntersectionObserver(function(es){
  es.forEach(function(e){
    if(!e.isIntersecting)return;
    e.target.classList.add("in");
    e.target.querySelectorAll(".bar i").forEach(function(b){b.style.width=b.dataset.w+"%";});
    e.target.querySelectorAll(".count").forEach(function(c){
      if(c.dataset.done)return;c.dataset.done=1;
      var to=parseFloat(c.dataset.to),dec=parseInt(c.dataset.dec||"0"),t0=null;
      function step(ts){if(!t0)t0=ts;var k=Math.min((ts-t0)/1400,1);
        c.textContent=(to*(1-Math.pow(1-k,3))).toFixed(dec);
        if(k<1)requestAnimationFrame(step);}
      requestAnimationFrame(step);
    });
    io.unobserve(e.target);
  });
},{threshold:.16});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});

/* 3D tilt */
document.querySelectorAll(".tilt").forEach(function(card){
  card.addEventListener("mousemove",function(ev){
    var r=card.getBoundingClientRect();
    var x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;
    card.style.transform="rotateY("+(x*17)+"deg) rotateX("+(-y*17)+"deg) translateY(-4px)";
  });
  card.addEventListener("mouseleave",function(){card.style.transform="";});
});

/* Contact form opens the visitor's mail app addressed to Tharunraj */
/* Back to top button */
(function(){
  var toTop=document.getElementById("toTop");
  addEventListener("scroll",function(){toTop.classList.toggle("show",scrollY>700);},{passive:true});
  toTop.addEventListener("click",function(){scrollTo({top:0,behavior:"smooth"});});
})();
document.getElementById("contactForm").addEventListener("submit",function(ev){
  ev.preventDefault();
  var fd=new FormData(ev.target);
  var subject=encodeURIComponent("Portfolio enquiry from "+(fd.get("name")||""));
  var body=encodeURIComponent((fd.get("message")||"")+"\n\n— "+(fd.get("name")||"")+" ("+(fd.get("email")||"")+")");
  document.getElementById("formNote").textContent="Opening your mail app…";
  location.href="mailto:tharunrajb2007@gmail.com?subject="+subject+"&body="+body;
});

/* Shattered photo pieces join together */
(function(){
  var img=document.getElementById("heroPhoto"),box=document.getElementById("photoShards");
  if(!img||!box)return;
  var polys=[
    "polygon(0 0,14% 0,10% 34%,16% 62%,8% 100%,0 100%)",
    "polygon(14% 0,27% 0,23% 30%,30% 58%,20% 100%,8% 100%,16% 62%,10% 34%)",
    "polygon(27% 0,40% 0,36% 36%,43% 66%,33% 100%,20% 100%,30% 58%,23% 30%)",
    "polygon(40% 0,53% 0,49% 32%,56% 60%,46% 100%,33% 100%,43% 66%,36% 36%)",
    "polygon(53% 0,66% 0,62% 38%,69% 64%,59% 100%,46% 100%,56% 60%,49% 32%)",
    "polygon(66% 0,79% 0,75% 30%,82% 58%,72% 100%,59% 100%,69% 64%,62% 38%)",
    "polygon(79% 0,90% 0,87% 36%,93% 66%,84% 100%,72% 100%,82% 58%,75% 30%)",
    "polygon(90% 0,100% 0,100% 100%,84% 100%,93% 66%,87% 36%)"
  ];
  var moves=[[-90,-60,-14],[-55,70,10],[-25,-95,-8],[0,90,12],[25,-90,-10],[55,75,9],[85,-65,14],[105,55,-12]];
  polys.forEach(function(poly,i){
    var s=document.createElement("div");
    s.className="shard";
    s.style.clipPath=poly;
    s.style.backgroundImage="url("+img.src+")";
    s.style.setProperty("--dx",moves[i][0]+"px");
    s.style.setProperty("--dy",moves[i][1]+"px");
    s.style.setProperty("--rot",moves[i][2]+"deg");
    s.style.transitionDelay=(i*95)+"ms";
    box.appendChild(s);
  });
  var card=box.closest(".photo-card");
  function assemble(){card.classList.add("assembled");}
  setTimeout(assemble,1050);
  card.addEventListener("click",function(){
    card.classList.remove("assembled");
    void card.offsetWidth;
    setTimeout(assemble,60);
  });
})();

/* Projects: one clear card at a time, flips as you scroll */
(function(){
  var wrap=document.querySelector(".proj-scroll"),car=document.getElementById("projCarousel");
  if(!wrap||!car)return;
  var cards=[].slice.call(car.children);
  var dots=[].slice.call(document.querySelectorAll("#projDots i"));
  var count=document.getElementById("projCount");
  function onScroll(){
    var r=wrap.getBoundingClientRect();
    var total=r.height-innerHeight;
    var p=total>0?Math.min(1,Math.max(0,-r.top/total)):0;
    var pos=p*(cards.length-1);
    cards.forEach(function(card,i){
      var d=i-pos, ad=Math.abs(d);
      var x=d*62, rot=d*-58, scale=1-Math.min(ad,1)*0.14;
      card.style.transform="translateX("+x+"%) rotateY("+rot+"deg) scale("+scale+")";
      card.style.opacity=ad>1.15?0:(1-Math.min(ad,1)*0.82);
      card.style.zIndex=String(20-Math.round(ad*5));
      card.style.pointerEvents=ad<0.45?"auto":"none";
      card.style.visibility=ad>1.2?"hidden":"visible";
    });
    var active=Math.round(pos);
    dots.forEach(function(dot,i){dot.classList.toggle("on",i===active);});
    if(count)count.textContent=(active+1)+" / "+cards.length;
  }
  addEventListener("scroll",onScroll,{passive:true});
  addEventListener("resize",onScroll);
  onScroll();
})();

/* Red ember particles + light trails */
(function(){
  var cv=document.getElementById("bgfx"),ctx=cv.getContext("2d"),W,H,pts=[],mx=.5,my=.5;
  function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight;}
  resize();addEventListener("resize",resize);
  for(var i=0;i<110;i++)pts.push({x:Math.random(),y:Math.random(),
    r:Math.random()*2.1+.5,s:Math.random()*.0009+.0003,tw:Math.random()*6.28,drift:(Math.random()-.5)*.0004});
  addEventListener("mousemove",function(e){mx=e.clientX/innerWidth;my=e.clientY/innerHeight;});
  function frame(t){
    ctx.clearRect(0,0,W,H);
    var gx=W*(.72+(mx-.5)*.08),gy=H*(.3+(my-.5)*.08);
    var g=ctx.createRadialGradient(gx,gy,0,gx,gy,Math.min(W,H)*.55);
    g.addColorStop(0,"rgba(225,6,0,.20)");g.addColorStop(1,"rgba(225,6,0,0)");
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    pts.forEach(function(p){
      p.y-=p.s;p.x+=p.drift+Math.sin(t/1600+p.tw)*.00025;
      if(p.y<-.02){p.y=1.02;p.x=Math.random();}
      if(p.x<-.02)p.x=1.02;if(p.x>1.02)p.x=-.02;
      var al=.3+.55*Math.abs(Math.sin(t/750+p.tw));
      ctx.fillStyle="rgba(255,"+(70+Math.floor(60*Math.sin(p.tw)))+",40,"+al+")";
      ctx.shadowColor="rgba(255,46,31,.9)";ctx.shadowBlur=9;
      ctx.beginPath();ctx.arc(p.x*W,p.y*H,p.r,0,6.29);ctx.fill();
    });
    ctx.shadowBlur=0;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

(function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.18});
document.querySelectorAll('.proj-carousel .proj').forEach(function(c){io.observe(c);});})();

(function(){var car=document.getElementById('projCarousel'),dots=[].slice.call(document.querySelectorAll('#projDots i')),count=document.getElementById('projCount');if(!car)return;
car.addEventListener('scroll',function(){var max=car.scrollWidth-car.clientWidth;var p=max>0?car.scrollLeft/max:0;var active=Math.round(p*(dots.length-1));dots.forEach(function(d,i){d.classList.toggle('on',i===active)});if(count)count.textContent=(active+1)+' / '+dots.length;},{passive:true});})();
