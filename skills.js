// 知识点怪物图鉴。每个知识点 = 一只怪：讲法 + 小玩具 + 出题机。
// 新增知识点：在 SK 里加一项。gen(R) 每次返回 {q,a,h,options?}，数字由日期决定，所以天天不同。
const nn=x=>String(+(+x).toFixed(6))
function rng(seed){let h=2166136261;for(const c of String(seed)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}
 const f=()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
 return{f,i:(a,b)=>a+Math.floor(f()*(b-a+1)),p:a=>a[Math.floor(f()*a.length)],mix(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}}}
const SK={
div:{subject:'数学',name:'小数点滑头怪',topic:'除以 0.1 和乘 0.1',color:'#ff9f5a',ear:0,
 story:'你有 3.6 升能量药水，要倒进 0.1 升的迷你瓶。瓶子这么小，肯定能装<b class=in>好多瓶</b>，一共 36 瓶。滑头怪最爱骗你说“除法一定越除越小”。别信它：<b class=in>瓶子比 1 小，瓶数就比原来多</b>。',
 chant:'除以小瓶子，瓶数往上跳；乘上零点几，身子往小缩。',
 steps:['先看除数：0.1 比 1 小，得数应该比 3.6 大。','除以 0.1 就是乘 10，小数点向右跳一格。','3.6 → 36。反过来验一验：36 × 0.1 = 3.6，对上了。'],
 gen(R){const t=R.i(0,2)
  if(t===0){const x=R.i(12,98)/10,[o,f,w]=R.p([['÷ 0.1',10,'除以 0.1 等于乘 10'],['÷ 0.1',10,'除以 0.1 等于乘 10'],['× 0.1',.1,'乘 0.1 等于除以 10'],['÷ 0.01',100,'除以 0.01 等于乘 100'],['÷ 0.5',2,'除以 0.5 等于乘 2']]);return{q:`${x} ${o} = ?`,a:nn(x*f),h:`${w}，得 ${nn(x*f)}。${f>1?'除数比 1 小，得数变大。':'乘的数比 1 小，得数变小。'}`}}
  if(t===1){const x=R.i(21,95)/10,d=R.p([.1,.4,.8,.9,1.2,1.5,2.5]),m=R.p(['÷','×']),up=(m==='÷')===(d<1);return{q:`不用算出来，比一比：${x} ${m} ${d}　○　${x}`,a:up?'>':'<',options:['>','<','='],h:`${d} 比 1 ${d<1?'小':'大'}。${m==='÷'?'除以':'乘'}比 1 ${d<1?'小':'大'}的数，得数变${up?'大':'小'}。`}}
  const c=R.p([.1,.2,.3,.4]),n=R.i(12,45);return{q:`${nn(c*n)} 升药水，每瓶装 ${c} 升，正好装满几瓶？`,a:nn(n),h:`${nn(c*n)} ÷ ${c} = ${n}（瓶）。瓶子比 1 升小，瓶数比 ${nn(c*n)} 多，合理。`}}},
rem:{subject:'数学',name:'余数变色龙',topic:'竖式里余数到底是多少',color:'#58c49a',ear:1,
 story:'算 3.39 ÷ 1.6 时，我们给两个数都戴上了<b class=in>放大 10 倍的放大镜</b>，变成 33.9 ÷ 16。商不会变，可是余数还在放大镜里，看上去是 0.3。<b class=in>摘下放大镜</b>，它的真身只有 0.03，也就是 3 个 0.01。',
 chant:'商不变，余数骗；摘掉放大镜，小数点搬回家。',
 steps:['在竖式里看：3 在十分位，看起来是 0.3。','被除数放大过 10 倍，余数要缩回去：0.3 ÷ 10 = 0.03。','用乘法抓变色龙：1.6 × 2.1 + 0.03 = 3.39，正好对上。'],
 gen(R){const t=R.i(0,2),m=R.p([1,1,2]),k=R.p([0,1]),D=R.i(1,2)*10+R.i(1,9),Q=k?R.i(1,3)*10+R.i(1,9):R.i(2,9),r=R.i(1,Math.min(9,D-1)),d=nn(D/10**m),q=nn(Q/10**k),u=10**-(m+k),rr=nn(r*u),x=nn(D*Q*u+r*u),hh=`验算：${d} × ${q} + ${rr} = ${x}。竖式里放大了 ${10**m} 倍，余数要缩回去。`
  if(t===0)return{q:`${x} ÷ ${d}，竖式算到商是 ${q} 时，最下面余下数字“${r}”。这个 ${r} 表示什么？`,a:`${r} 个 ${nn(u)}`,options:[1,.1,.01,.001].map(v=>`${r} 个 ${v}`),h:hh}
  if(t===1)return{q:`${x} ÷ ${d}，商取 ${q} 时，余数是多少？`,a:rr,h:hh}
  return{q:`一个数除以 ${d}，商是 ${q}，余数是 ${rr}。这个数是多少？`,a:x,h:`被除数 = 除数 × 商 + 余数 = ${d} × ${q} + ${rr} = ${x}。`}}},
tri:{subject:'数学',name:'半块盾牌怪',topic:'三角形面积和变化的底',color:'#7d8ff5',ear:2,
 story:'三角形只是<b class=in>半块盾牌</b>。用影分身变出一个一模一样的，两块合体才是平行四边形大盾牌。底 × 高算的是<b class=in>整块</b>，所以最后一定要劈一半：÷ 2。切掉一小条底，切下来的小三角形<b class=in>和原来一样高</b>，这就是找到高的秘密通道。',
 chant:'单位先统一，小块找出高；算完整盾牌，记得劈一刀。',
 steps:['统一单位：0.3 分米 = 3 厘米。','小块找高：18 × 2 ÷ 3 = 12（厘米）。','算原来的：15 × 12 ÷ 2 = 90（平方厘米）。你第一次写 180，就是忘了劈一刀。'],
 gen(R){const t=R.i(0,3)
  if(t<2){const b=R.i(5,12)*2,c=R.i(2,5),h=R.i(3,8)*2,s=c*h/2,up=t===1;return{q:`一个三角形的底是 ${b} 厘米，底${up?'增加':'减少'} ${c/10} 分米（高不变），面积就${up?'增加':'减少'} ${s} 平方厘米。原来三角形的面积是多少平方厘米？`,a:nn(b*h/2),h:`${c/10} 分米 = ${c} 厘米；高 ${s} × 2 ÷ ${c} = ${h}；面积 ${b} × ${h} ÷ 2 = ${b*h/2}。`}}
  if(t===2){const b=R.i(6,20),h=R.i(4,12)*2,S=b*h/2;return{q:`三角形的面积是 ${S} 平方厘米，底是 ${b} 厘米，高是多少厘米？`,a:nn(h),h:`先合体成大盾牌：${S} × 2 = ${S*2}；再 ${S*2} ÷ ${b} = ${h}。`}}
  const S=R.i(12,60)*2,g=R.i(0,1);return{q:g?`一个平行四边形的面积是 ${S} 平方厘米，和它等底等高的三角形面积是多少平方厘米？`:`一个三角形的面积是 ${S} 平方厘米，和它等底等高的平行四边形面积是多少平方厘米？`,a:nn(g?S/2:S*2),h:`等底等高时，三角形是平行四边形的一半。${S} ${g?'÷':'×'} 2 = ${g?S/2:S*2}。`}}},
frame:{subject:'数学',name:'变形框架怪',topic:'框架拉一拉，周长和面积',color:'#ef6f86',ear:3,
 story:'木条框架像<b class=in>变形机器人</b>：四根木条是骨头，怎么拉都不会变长变短，所以<b class=in>周长不变</b>。可它站得越歪，身高越矮，面积就越小；站直成长方形时，面积最大。题里的 10 厘米是歪着站时的<b class=in>身高</b>，不是骨头。',
 chant:'骨头不变，周长不变；站直才能量骨头。',
 steps:['先算歪着时的面积：18 × 10 = 180（平方厘米）。','站直后的面积：180 + 36 = 216（平方厘米）。','求真正的骨头：216 ÷ 18 = 12（厘米）。','周长：(18 + 12) × 2 = 60（厘米）。56 是把身高 10 当成了骨头。'],
 gen(R){const t=R.i(0,4),b=R.i(12,25),h=R.i(6,10),s=h+R.i(1,4)
  if(t<2)return{q:`用木条钉成一个平行四边形框架，底 ${b} 厘米，高 ${h} 厘米。把它拉成长方形后，面积增加了 ${b*(s-h)} 平方厘米。长方形的周长是多少厘米？`,a:nn(2*(b+s)),h:`${b} × ${h} + ${b*(s-h)} = ${b*s}；宽 ${b*s} ÷ ${b} = ${s}；周长 (${b} + ${s}) × 2 = ${2*(b+s)}。`}
  if(t===2)return{q:`一个长 ${b} 厘米、宽 ${s} 厘米的长方形框架，拉成底 ${b} 厘米、高 ${h} 厘米的平行四边形。面积减少了多少平方厘米？`,a:nn(b*(s-h)),h:`底没变，高矮了 ${s} − ${h} = ${s-h}；${b} × ${s-h} = ${b*(s-h)}。`}
  if(t===3)return{q:`平行四边形框架的周长是 ${2*(b+s)} 厘米，底是 ${b} 厘米。拉成长方形后，面积是多少平方厘米？`,a:nn(b*s),h:`周长不变：另一根骨头 ${2*(b+s)} ÷ 2 − ${b} = ${s}；面积 ${b} × ${s} = ${b*s}。`}
  const up=R.i(0,1);return{q:up?'把平行四边形木框拉成长方形，会怎样？':'把长方形木框拉成平行四边形，会怎样？',a:up?'周长不变，面积变大':'周长不变，面积变小',options:['周长不变，面积变大','周长不变，面积变小','周长变大，面积不变','周长、面积都不变'],h:'骨头长度没变，所以周长不变。站直时最高，面积最大。'}}},
fair:{subject:'数学',name:'歪心裁判怪',topic:'游戏公不公平',color:'#b07ae6',ear:0,
 story:'抽卡对战前，要当<b class=in>真正的裁判</b>：不能凭“单数双数各一半”的感觉，要把<b class=in>所有抽法一个不漏列出来</b>。6、3、4、5 抽两张共有 6 种，和是单数的有 4 种，双数只有 2 种。4 比 2，楷楷占了便宜，所以不公平。',
 chant:'别猜一半一半，全部列出来看；两边一样多，才算公平战。',
 steps:['固定第一张 6：6+3、6+4、6+5。','换成 3：3+4、3+5；换成 4：4+5。共 6 种。','数一数：单数 9、11、7、9 有 4 种；双数 10、8 有 2 种。不公平，打 ×。'],
 gen(R){const t=R.i(0,3)
  if(t<2){let c;do c=R.mix([2,3,4,5,6,7,8,9]).slice(0,4);while(c.every(v=>v%2===c[0]%2));const l=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)l.push([c[i],c[j]]);const o=l.filter(([x,y])=>(x+y)%2),e=6-o.length,h='全部 6 种：'+l.map(([x,y])=>`${x}+${y}=${x+y}`).join('，')+`。单数 ${o.length} 种，双数 ${e} 种。`
   return t?{q:`从卡片 ${c.join('、')} 中任意抽两张，和是单数甲赢，和是双数乙赢。这个游戏公平吗？`,a:o.length===e?'公平':'不公平',options:['公平','不公平'],h}:{q:`从卡片 ${c.join('、')} 中任意抽两张（不看先后），和是单数的抽法有几种？`,a:nn(o.length),h}}
  if(t===2){const a=R.i(3,9),b=a+R.i(1,5);return{q:`袋里有 ${a} 个红球、${b} 个黄球，大小相同。摸到红球甲赢，摸到黄球乙赢。只添红球，要添几个才公平？`,a:nn(b-a),h:`两种球一样多才公平：${b} − ${a} = ${b-a}。`}}
  const n=R.i(2,5),g=6-n,l=n-1;return{q:`掷一枚骰子，点数大于 ${n} 甲赢，小于 ${n} 乙赢，等于 ${n} 重掷。谁赢的可能性大？`,a:g>l?'甲':'乙',options:['甲','乙','一样大'],h:`大于 ${n} 的有 ${g} 个，小于 ${n} 的有 ${l} 个。`}}},
tail:{subject:'数学',name:'小尾巴怪',topic:'去尾法和进一法',color:'#e9b52f',ear:1,
 story:'装备商店<b class=in>不卖 0.3 本笔记本</b>。钱只够买 27 本多一点，那“一点”就是小尾巴，再长也要剪掉，这叫去尾法。运水果刚好相反：最后剩一小筐，也得<b class=in>再派一辆车</b>，这叫进一法。',
 chant:'买东西、做东西，剪尾巴；装东西、运东西，多一趟。',
 steps:['剩下的钱：100 − 12.5 = 87.5（元）。','87.5 ÷ 3.2 = 27.34…，本数只能是整数，剪掉尾巴。','可以写成 87.5 ÷ 3.2 ≈ 27（本），旁边写“去尾”；27 本要 86.4 元，还剩 1.1 元，买不了第 28 本。'],
 gen(R){const t=R.i(0,3)
  if(t===0){const p=R.p([2.4,2.6,3.2,3.4,3.6,4.2]),n=R.i(12,26),T=Math.ceil(p*n/10+1)*10;let f=R.i(11,29)/2;let m=T-f;if(Number.isInteger(+nn(m/p))){f+=.5;m-=.5}const k=Math.floor(m/p+1e-9);return{q:`王老师带了 ${T} 元，先花 ${nn(f)} 元买铅笔，剩下的买每本 ${p} 元的笔记本，最多买几本？`,a:nn(k),h:`${T} − ${nn(f)} = ${nn(m)}；${nn(m)} ÷ ${p} ≈ ${k}（去尾）。${k} 本花 ${nn(k*p)} 元，剩下的不够再买一本。`}}
  if(t===1){const c=R.p([.6,.7,.8,1.2,1.5]),n=R.i(6,15),w=c*n+R.p([.1,.2,.3]);return{q:`仓库有 ${nn(w)} 吨水果，一辆车每次运 ${c} 吨，至少要运几次？`,a:nn(n+1),h:`${n} 次只能运 ${nn(c*n)} 吨，还剩 ${nn(w-c*n)} 吨，再跑一趟：${n+1} 次。`}}
  if(t===2){const c=R.p([1.4,1.8,2.2,2.3]),n=R.i(8,19),w=c*n+R.p([.9,1,1.1,1.3]);return{q:`做一件队服要用布 ${c} 米，${nn(w)} 米布最多能做几件？`,a:nn(n),h:`${n} 件用 ${nn(c*n)} 米，剩 ${nn(w-c*n)} 米不够再做一件，剪掉尾巴。`}}
  const [s,a]=R.p([['用油桶装油，问至少要几个桶','进一法'],['用彩带做蝴蝶结，问最多做几个','去尾法'],['同学们坐船过河，问至少租几条船','进一法'],['带的钱买篮球，问最多买几个','去尾法'],['把蛋糕装盒，问能装满几盒','去尾法'],['往停车场运货，问至少运几趟','进一法']]);return{q:`${s}。除不尽时用哪种方法？`,a,options:['去尾法','进一法','四舍五入'],h:a==='去尾法'?'不够一整份就不算，剪尾巴。':'剩一点也得装走，多加一份。'}}},
seg:{subject:'数学',name:'两段能量条怪',topic:'分段计费倒着算',color:'#3fb4d8',ear:2,
 story:'电费像<b class=in>两段能量条</b>。第一段 100 格，每格 0.52 元，充满正好 52 元；第二段每格 0.6 元。付了 64.6 元，先把第一段的 52 元交掉，剩下 12.6 元<b class=in>全是第二段</b>的：12.6 ÷ 0.6 = 21 格。别忘了把第一段的 100 格加回来。',
 chant:'先充满第一段，剩下的算第二段，两段相加才过关。',
 steps:['第一段：100 × 0.52 = 52（元）。','第二段的钱：64.6 − 52 = 12.6（元）。','第二段的格数：12.6 ÷ 0.6 = 21，不是 2.1。检查：2.1 × 0.6 只有 1.26。','加起来：100 + 21 = 121（千瓦时）。'],
 gen(R){const t=R.i(0,3)
  if(t===0){const a=R.p([.5,.52,.48]),b=R.p([.6,.65,.8]),x=R.i(2,9)*5+R.p([0,1,2]),T=100*a+b*x;return{q:`每月用电不超过 100 千瓦时，每千瓦时 ${a} 元；超过部分每千瓦时 ${b} 元。小明家付了 ${nn(T)} 元，用电多少千瓦时？`,a:nn(100+x),h:`第一段 ${nn(100*a)} 元；(${nn(T)} − ${nn(100*a)}) ÷ ${b} = ${x}；100 + ${x} = ${100+x}。`}}
  const s=R.p([8,9,10,11]),p=R.p([1.8,2.2,2.4,2.6]),x=R.i(3,15)
  if(t===1)return{q:`出租车 3 千米以内 ${s} 元，超过部分每千米 ${p} 元。坐 ${3+x} 千米要多少元？`,a:nn(s+p*x),h:`${s} + (${3+x} − 3) × ${p} = ${nn(s+p*x)}。`}
  if(t===2)return{q:`出租车 3 千米以内 ${s} 元，超过部分每千米 ${p} 元。爸爸付了 ${nn(s+p*x)} 元，坐了多少千米？`,a:nn(3+x),h:`(${nn(s+p*x)} − ${s}) ÷ ${p} = ${x}；别忘了加上前 3 千米，共 ${3+x} 千米。`}
  const d=R.p([.3,.6,.7,.8,.9]),k=R.i(11,49);return{q:`${nn(d*k)} ÷ ${d} = ?`,a:nn(k),h:`两个数都放大 10 倍：${nn(d*k*10)} ÷ ${nn(d*10)} = ${k}。验算 ${k} × ${d} = ${nn(d*k)}。`}}}
}
// —— 讲解里的小玩具 ——
const rg=(id,min,max,v,step,label)=>`<label class=rg>${label}<input type=range id=${id} min=${min} max=${max} value=${v} step=${step}></label>`
const TOY={
div(el){el.innerHTML=rg('tdiv',0,4,1,1,'换个瓶子')+'<div id=tdo></div>';const s=[2,1,.4,.2,.1],f=()=>{const v=s[$('tdiv').value],n=+nn(3.6/v);$('tdo').innerHTML=`<p class=big>3.6 ÷ ${v} = ${nn(n)}</p><p>${v<1?'瓶子比 1 小，瓶数变多了':v===1?'瓶子正好是 1，瓶数不变':'瓶子比 1 大，瓶数变少'}</p><div class=bot>${'<i></i>'.repeat(Math.ceil(n-1e-9))}</div>`};$('tdiv').oninput=f;f()},
rem(el){let on=true;const f=()=>{el.innerHTML=`<button type=button>${on?'摘下放大镜':'戴上放大镜'}</button><p class=big>${on?'33.9 ÷ 16 = 2.1 余 <em>0.3</em>':'3.39 ÷ 1.6 = 2.1 余 <em>0.03</em>'}</p><p>${on?'放大 10 倍看到的样子。商是真的，余数是假的。':'商还是 2.1，余数露出真身：3 个 0.01。'}</p>`;el.querySelector('button').onclick=()=>{on=!on;f()}};f()},
tri(el){let on=false;const f=()=>{el.innerHTML=`<button type=button>${on?'劈一半':'影分身，合体'}</button><svg viewBox="0 0 330 150"><path d="M20 130H200L80 20Z" fill="#7d8ff5"/>${on?'<path d="M80 20H260L200 130Z" fill="#c4cdff"/>':''}<path d="M80 20V130" stroke="#192c51" stroke-dasharray="5 5" stroke-width="2"/><text x="88" y="90">高 12</text><text x="85" y="148">底 15</text></svg><p class=big>${on?'整块：15 × 12 = 180':'半块：15 × 12 ÷ 2 = 90'}</p>`;el.querySelector('button').onclick=()=>{on=!on;f()}};f()},
frame(el){el.innerHTML=rg('tf',35,90,56,1,'拉一拉框架')+'<div id=tfo></div>';const f=()=>{const g=+$('tf').value,a=(g===56?56.4427:g)*Math.PI/180,L=108,W=162,x=L*Math.cos(a),y=L*Math.sin(a),h=12*Math.sin(a),st=g===90;$('tfo').innerHTML=`<svg viewBox="0 0 330 150"><path d="M30 135H${30+W}L${30+W+x} ${135-y}H${30+x}Z" fill="#ffdbe1" stroke="#ef6f86" stroke-width="7" stroke-linejoin="round"/>${st?'':`<path d="M${30+x} ${135-y}V135" stroke="#192c51" stroke-dasharray="5 5" stroke-width="2"/>`}<text x="95" y="128">18</text></svg><div class=tri3><span>骨头<b>18 和 12</b></span><span>身高<b>${h.toFixed(1)}</b></span><span>周长<b>60</b></span><span>面积<b>${(18*h).toFixed(0)}</b></span></div><p>${st?'站直了！身高等于骨头，面积最大。':'歪着站：骨头没变，身高变矮。'}</p>`};$('tf').oninput=f;f()},
fair(el){const c=[6,3,4,5],l=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)l.push([c[i],c[j]]);let n=0;const f=()=>{const s=l.slice(0,n),o=s.filter(([a,b])=>(a+b)%2).length;el.innerHTML=`<button type=button>${n<6?`翻开第 ${n+1} 种抽法`:'重新翻'}</button><div class=deal>${l.map(([a,b],i)=>i<n?`<span class="${(a+b)%2?'o':'e'}">${a}+${b}=${a+b}</span>`:'<span>？</span>').join('')}</div><p class=big>楷楷（单数）${o}　比　楠楠（双数）${n-o}</p>`;el.querySelector('button').onclick=()=>{n=n<6?n+1:0;f()}};f()},
tail(el){let k=0;const f=()=>{el.innerHTML=`<div class=row><button type=button class="${k?'':'go'}">去商店买</button><button type=button class="${k?'go':''}">派车去运</button></div><p class=big>${k?'7.4 ÷ 0.6 = 12.33… → 13 次':'87.5 ÷ 3.2 = 27.34… → 27 本'}</p><p>${k?'尾巴是真的水果，不能丢下，多跑一趟。':'尾巴是不够一本的钱，剪掉。'}</p>`;el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{k=i;f()})};f()},
seg(el){el.innerHTML=rg('ts',50,160,121,1,'用电量')+'<div id=tso></div>';const f=()=>{const v=+$('ts').value,a=Math.min(v,100),b=v-a;$('tso').innerHTML=`<div class=bar><i style="width:${a/1.6}%"></i><u style="width:${b/1.6}%"></u></div><p>第一段 ${a} × 0.52 = ${nn(a*.52)} 元${b?`　第二段 ${b} × 0.6 = ${nn(b*.6)} 元`:''}</p><p class=big>${v} 千瓦时，付 ${nn(a*.52+b*.6)} 元</p>`};$('ts').oninput=f;f()}
}
function mon(id,cls=''){const m=SK[id],e=['<path d="M28 34L22 8L44 24M72 34L78 8L56 24"/>','<circle cx="26" cy="22" r="11"/><circle cx="74" cy="22" r="11"/>','<path d="M34 28L30 2L50 18L70 2L66 28"/>','<path d="M46 24V6H54V24"/><circle cx="50" cy="7" r="7"/>'][m.ear]
 return `<svg class="mon ${cls}" viewBox="0 0 100 100" aria-hidden=true><g fill="${m.color}">${e}<rect x="14" y="20" width="72" height="70" rx="32"/></g><circle cx="37" cy="50" r="11" fill="#fff"/><circle cx="63" cy="50" r="11" fill="#fff"/><circle cx="39" cy="52" r="5" fill="#192c51"/><circle cx="61" cy="52" r="5" fill="#192c51"/><path d="M36 70Q50 ${cls==='got'?84:62} 64 70" stroke="#192c51" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`}
