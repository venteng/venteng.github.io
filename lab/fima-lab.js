/* FIMA Lab page (FIMA_Lab.html, FIMA_Lab-zh.html). Written 2026-12-18.
   Each card animates one of the lab's own results, on simulated data:
   1 credit: profit, not accuracy (approval cutoff)      2 trading: news-aware Bitcoin volatility
   3 risk: Bitcoin tail risk with jumps (SVCJ), VaR 99%  4 derivatives: importance sampling */
(function(){
var root=document.querySelector('.fl');if(!root)return;
var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var zh=root.getAttribute('data-lang')==='zh';
function T(en,c){return zh?c:en;}
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function nrm(r){var u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}
var NS='http://www.w3.org/2000/svg';
function el(tag,a,parent){var e=document.createElementNS(NS,tag);for(var k in a)e.setAttribute(k,a[k]);if(parent)parent.appendChild(e);return e;}
function txt(parent,x,y,s,a){a=a||{};a.x=x;a.y=y;a['font-family']='sans-serif';if(!a['font-size'])a['font-size']=10;var e=el('text',a,parent);e.textContent=s;return e;}
function clear(g){while(g.firstChild)g.removeChild(g.firstChild);}
function pts(a){return a.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' ');}

/* hero: Monte Carlo paths of a geometric Brownian motion */
var c=document.getElementById('fl-mc');
if(c&&c.getContext){var x=c.getContext('2d'),W,H,paths=[],hr=Math.random;
function size(){W=c.width=c.offsetWidth*2;H=c.height=c.offsetHeight*2;}
size();window.addEventListener('resize',size);
function np(){return {t:0,pts:[[0,H*0.62]],hue:hr()<.5?'255,255,255':'140,230,190'};}
for(var i=0;i<14;i++){paths.push(np());paths[i].t=-i*12;}
function step(){x.clearRect(0,0,W,H);
for(var k=0;k<paths.length;k++){var p=paths[k];p.t++;
if(p.t>0){var last=p.pts[p.pts.length-1];p.pts.push([last[0]+W/220,last[1]*Math.exp(-0.0002+0.018*nrm(hr))]);}
if(p.pts[p.pts.length-1][0]>W){paths[k]=np();continue;}
x.beginPath();x.strokeStyle='rgba('+p.hue+',0.55)';x.lineWidth=2;
for(var j=0;j<p.pts.length;j++){if(j)x.lineTo(p.pts[j][0],p.pts[j][1]);else x.moveTo(p.pts[j][0],p.pts[j][1]);}x.stroke();}
if(!still)requestAnimationFrame(step);}
step();}

/* one clock for the four cards; a card animates only while it is on screen */
var tasks=[];
function add(id,make){var s=document.getElementById(id);if(!s)return;var t=make(s);t.on=still;tasks.push(t);t.svg=s;t.tick(still?1e6:0);}
function loop(now){tasks.forEach(function(t){if(t.on)t.tick(now);});requestAnimationFrame(loop);}

/* 1. Profit, not accuracy: move the approval cutoff from 0.5 (accuracy) to 0.8 (profit) */
add('fl-v1',function(s){
var n=60,R=0.15,LGD=0.6,x0=16,x1=284,d,seed=11;
function gen(sd){var r=rng(sd),a=[];for(var i=0;i<n;i++){var p=0.06+0.92*Math.pow(r(),0.55);a.push({p:p,y:r()<p,L:0.5+1.5*r(),jy:30+r()*66});}return a;}
function st(c){var ok=0,pr=0;d.forEach(function(b){var ap=b.p>=c;if(ap===b.y)ok++;if(ap)pr+=b.y?R*b.L:-LGD*b.L;});return [ok/n,pr];}
for(;seed<300;seed++){d=gen(seed);var a=st(.5),b=st(.8);if(a[0]>b[0]+.04&&b[1]>a[1]+1.5)break;}
el('line',{x1:x0,y1:104,x2:x1,y2:104,stroke:'#99a'},s);
txt(s,x0,117,'0',{fill:'#667'});txt(s,x1-4,117,'1',{fill:'#667'});
txt(s,150,117,T('predicted repayment probability →','預測還款機率 →'),{fill:'#667','text-anchor':'middle'});
var dots=d.map(function(b){return el('circle',{cx:x0+(x1-x0)*b.p,cy:b.jy,r:(1.8+2.2*b.L).toFixed(1)},s);});
var cl=el('line',{y1:22,y2:104,stroke:'#155799','stroke-width':2},s);
var ct=txt(s,0,131,'',{fill:'#155799','text-anchor':'middle','font-weight':'bold'});
var ta=txt(s,x0,14,'',{fill:'#2b3a4a','font-size':11});
var tp=txt(s,x1,14,'',{fill:'#2b3a4a','font-size':11,'text-anchor':'end'});
return {tick:function(now){
var u=(now/1000)%9,f=u<2?0:u<4.5?(u-2)/2.5:u<6.5?1:u<9?1-(u-6.5)/2.5:0;f=f*f*(3-2*f);var cut=.5+.3*f;
var X=x0+(x1-x0)*cut;cl.setAttribute('x1',X);cl.setAttribute('x2',X);ct.setAttribute('x',Math.min(Math.max(X,40),260));
ct.textContent=T('cutoff ','門檻 ')+cut.toFixed(2)+(f<.02?T(' · most accurate',' · 最準確'):f>.98?T(' · most profitable',' · 最賺錢'):'');
dots.forEach(function(e,i){var b=d[i],ap=b.p>=cut;e.setAttribute('fill',b.y?'#159957':'#d9534f');e.setAttribute('fill-opacity',ap?.85:.18);});
var m=st(cut);ta.textContent=T('Accuracy ','準確度 ')+Math.round(m[0]*100)+'%';
tp.textContent=T('Profit ','獲利 ')+(m[1]>=0?'+':'−')+Math.abs(m[1]).toFixed(1);tp.setAttribute('fill',m[1]>=0?'#159957':'#d9534f');
}};});

/* a strip that scrolls left one bar at a time */
function strip(s,n,next,draw,ms){
var bars=[];for(var i=0;i<n;i++)bars.push(next());var last=0;
return {tick:function(now){if(!last)last=now;while(now-last>ms){bars.shift();bars.push(next());last+=ms;if(now-last>ms*n)last=now;}draw(bars,still?0:(now-last)/ms);}};}

/* 2. Bitcoin volatility every 30 minutes; news nudges the forecast */
add('fl-v2',function(s){
var r=rng(5),h=0,n=34,w=300/(n-1),g=el('g',{},s);
function next(){var news=r()<0.13,fc=Math.exp(0.82*h),hn=0.82*h+0.22*nrm(r)+(news?0.75:0);
var o={v:Math.exp(hn),f:fc,g:news?fc*Math.exp(0.55):fc,news:news};h=hn;return o;}
var key=el('g',{},s);
el('line',{x1:8,y1:10,x2:22,y2:10,stroke:'#155799','stroke-width':2,'stroke-dasharray':'4 3'},key);
txt(key,26,13,T('market data only','僅用市場資料'),{fill:'#155799'});
el('line',{x1:122,y1:10,x2:136,y2:10,stroke:'#159957','stroke-width':2.4},key);
txt(key,140,13,T('+ reading the news','+ 讀新聞'),{fill:'#159957'});
function Y(v){return 118-Math.min(v,3.4)*26;}
return strip(s,n,next,function(b,f){clear(g);var off=-f*w,F=[],G=[];
b.forEach(function(o,i){var X=i*w+off;
el('rect',{x:X+1,y:Y(o.v),width:w-2,height:118-Y(o.v),rx:1.5,fill:o.news?'#f0ad4e':'#c9d8e6'},g);
if(o.news)txt(g,X+w/2,Y(o.v)-4,'📰',{'font-size':11,'text-anchor':'middle'});
F.push([X+w/2,Y(o.f)]);G.push([X+w/2,Y(o.g)]);});
el('polyline',{points:pts(F),fill:'none',stroke:'#155799','stroke-width':2,'stroke-dasharray':'4 3'},g);
el('polyline',{points:pts(G),fill:'none',stroke:'#159957','stroke-width':2.4},g);
txt(g,296,134,T('30-min realized volatility','30 分鐘已實現波動度'),{fill:'#667','text-anchor':'end','font-size':9});},700);});

/* 3. Bitcoin daily returns with jumps (SVCJ) and the 99% VaR line */
add('fl-v3',function(s){
var r=rng(9),v=1,n=46,w=300/(n-1),g=el('g',{},s),Z=62,k=9;
function next(){var j=r()<0.05,Jv=j?2.2+2*r():0;
v=Math.max(0.25,v+0.12*(1-v)+0.18*Math.sqrt(v)*nrm(r));
var VaR=-(2.33*Math.sqrt(v)+0.35),ret=Math.sqrt(v)*nrm(r)+(j?-(1.4+2.2*r()):0);v+=Jv;
return {r:ret,VaR:VaR,j:j};}
return strip(s,n,next,function(b,f){clear(g);var off=-f*w,L=[];
el('line',{x1:0,y1:Z,x2:300,y2:Z,stroke:'#cfd8e0'},g);
b.forEach(function(o,i){var X=i*w+off,y=Math.max(8,Math.min(128,Z-o.r*k)),br=o.r<o.VaR;
el('rect',{x:X+.8,y:Math.min(Z,y),width:w-1.6,height:Math.max(1,Math.abs(y-Z)),fill:o.j?'#f0ad4e':o.r>=0?'#7fb8a0':'#8fa9c4'},g);
if(br)el('circle',{cx:X+w/2,cy:y,r:4.5,fill:'none',stroke:'#d9534f','stroke-width':1.6},g);
L.push([X+w/2,Math.max(8,Z-o.VaR*k)]);});
el('polyline',{points:pts(L),fill:'none',stroke:'#d9534f','stroke-width':1.8,'stroke-dasharray':'5 3'},g);
txt(g,296,12,'VaR 99%',{fill:'#d9534f','text-anchor':'end','font-weight':'bold'});
txt(g,4,12,T('■ jump','■ 跳躍'),{fill:'#e0962e'});
txt(g,4,134,T('daily Bitcoin returns','比特幣日報酬'),{fill:'#667','font-size':9});},450);});

/* 4. A far out-of-the-money call: plain Monte Carlo against importance sampling */
add('fl-v4',function(s){
var S0=100,K=150,sg=0.3,th=Math.log(K/S0)/sg+sg/2+0.35,m=40,np=24;
function Phi(z){var t=1/(1+0.2316419*Math.abs(z)),y=t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));var p=1-Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)*y;return z>=0?p:1-p;}
var d1=(Math.log(S0/K)+sg*sg/2)/sg,exact=S0*Phi(d1)-K*Phi(d1-sg);
function est(shift,N,sd){var r=rng(sd),a=0,b=0;for(var i=0;i<N;i++){var B=nrm(r)+shift,ST=S0*Math.exp(-sg*sg/2+sg*B),w=Math.exp(-shift*B+shift*shift/2),y=Math.max(ST-K,0)*w;a+=y;b+=y*y;}a/=N;return [a,Math.sqrt((b/N-a*a)/N)];}
var E=[est(0,4000,3),est(th,4000,3)];
function path(r,shift){var B=0,q=[[18,0]];for(var i=1;i<=m;i++){B+=nrm(r)/Math.sqrt(m)+shift/m;q.push([18+i*250/m,B]);}return {q:q,B:B,ST:S0*Math.exp(-sg*sg/2+sg*B),w:Math.exp(-shift*B+shift*shift/2)};}
var P=[[],[]],r=rng(21);for(var i=0;i<np;i++){P[0].push(path(r,0));P[1].push(path(r,th));}
function Y(S){return Math.max(20,Math.min(118,104-(Math.log(S/S0)/Math.log(2.2))*72));}
el('line',{x1:18,y1:Y(K),x2:282,y2:Y(K),stroke:'#159957','stroke-dasharray':'5 4','stroke-width':1.5},s);
txt(s,282,Y(K)-4,T('strike','履約價'),{fill:'#159957','text-anchor':'end'});
var g=el('g',{},s),t1=txt(s,8,13,'',{fill:'#2b3a4a','font-size':11,'font-weight':'bold'}),t2=txt(s,292,13,'',{fill:'#2b3a4a','text-anchor':'end'}),t3=txt(s,8,134,'',{fill:'#2b3a4a','font-size':9.5});
var ph=-1,shown=-1;
return {tick:function(now){var u=(now/1000)%12,k2=u<6?0:1,v=u-(k2?6:0),cnt=Math.min(np,Math.floor(v/3.6*np)+1);
if(still){k2=1;cnt=np;}
if(k2!==ph){ph=k2;shown=-1;clear(g);}
if(cnt===shown)return;
for(var i=shown+1;i<cnt;i++){var o=P[k2][i],hit=o.ST>K;
el('polyline',{points:pts(o.q.map(function(p){return [p[0],Y(S0*Math.exp(-sg*sg/2*(p[0]-18)/250+sg*p[1]))];})),fill:'none',stroke:hit?'#159957':'#9aa7b4','stroke-width':hit?1.6:1,'stroke-opacity':hit&&k2?Math.max(.3,Math.min(1,o.w*6)):.75},g);}
shown=cnt-1;var h=0;for(var j=0;j<cnt;j++)if(P[k2][j].ST>K)h++;
t1.textContent=k2?T('Importance sampling','重要性抽樣'):T('Plain Monte Carlo','一般蒙地卡羅');
t2.textContent=T('paths above strike: ','超過履約價的路徑：')+h+' / '+cnt;
var e=E[k2];t3.textContent=T('price ≈ ','價格 ≈ ')+e[0].toFixed(2)+' ± '+e[1].toFixed(2)+T('  (exact ','（精確值 ')+exact.toFixed(2)+T(', 4,000 paths each)','，各 4,000 條路徑）');
}};});

if(!still){requestAnimationFrame(loop);
if('IntersectionObserver' in window){var vo=new IntersectionObserver(function(es){es.forEach(function(en){tasks.forEach(function(t){if(t.svg===en.target)t.on=en.isIntersecting;});});});tasks.forEach(function(t){vo.observe(t.svg);});}
else tasks.forEach(function(t){t.on=true;});}

/* cards fade in; numbers count up */
if(!still&&'IntersectionObserver' in window)root.classList.add('js');
var cards=document.querySelectorAll('.fl-card'),nums=document.querySelectorAll('.fl-stat b');
function count(b){var n=+b.getAttribute('data-n'),s=b.getAttribute('data-plain')?n-16:0,t0=null;
function f(ts){if(!t0)t0=ts;var q=Math.min(1,(ts-t0)/1200);b.textContent=Math.round(s+(n-s)*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
if('IntersectionObserver' in window&&!still){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){if(en.target.tagName==='B')count(en.target);else en.target.classList.add('on');io.unobserve(en.target);}});},{threshold:.2});
cards.forEach(function(e){io.observe(e);});nums.forEach(function(e){io.observe(e);});}
else{cards.forEach(function(e){e.classList.add('on');});}
})();
