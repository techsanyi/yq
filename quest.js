// 闯关引擎：每日出题、掌握程度、错题本、试卷分析页
const SID=Object.keys(SK),GAP=[1,1,2,4,7,14],FULL=3
const ymd=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
const plus=(n)=>{const d=new Date();d.setDate(d.getDate()+n);return ymd(d)}
db.sk=db.sk||{};db.re=db.re||{};db.log=db.log||{};db.bad=db.bad||[]
const order=PAPERS.flatMap(p=>[...(p.weak||[]),...(p.watch||[])]).map(x=>x.s).filter(Boolean)
const lv=s=>db.sk[s]?.lv||0,got=s=>lv(s)>=FULL
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const hp=s=>`<span class=hp aria-label="剩余血量 ${Math.max(0,FULL-lv(s))}">${'♥'.repeat(Math.max(0,FULL-lv(s)))}<s>${'♥'.repeat(Math.min(FULL,lv(s)))}</s></span>`
function make(s,seed){const R=rng(s+seed),x=SK[s].gen(R);return{...x,options:x.options&&(x.options.length>2?R.mix(x.options):x.options),skill:s,seed,k:'打怪 · '+SK[s].topic,id:'#'+s+seed,num:x.num??!x.options}}
function several(s,n,seed){const o=[];for(let i=0;o.length<n&&i<60;i++){const x=make(s,seed+'-'+i);if(!o.some(y=>y.q===x.q))o.push(x)}return o}
// 每天 10 题：数学怪 4 + 数学保鲜 1 + 英语怪 3 + 英语题库 1 + 语文 1；当天固定，第二天换新
const PLAN=2
function plan(){const t=ymd(),R=rng('day'+t)
 const due=s=>(db.sk[s]?.due||'')<=t
 const beasts=(sub,n)=>R.mix(SID.filter(s=>SK[s].subject===sub)).sort((a,b)=>(due(b)-due(a))||(lv(a)-lv(b))||(hot(b)-hot(a))).slice(0,n)
 const pickS=[...beasts('数学',4),...beasts('英语',3)]
 const take=(pool,n)=>{const m=R.mix(pool.filter(x=>db.miss.includes(x.id)&&db.re[x.id]?.d!==t)),u=R.mix(pool.filter(x=>!db.ok.includes(x.id)&&!db.miss.includes(x.id))),o=R.mix(pool.filter(x=>db.ok.includes(x.id)));return[...m,...u,...o].slice(0,n)}
 const eng=all.filter(x=>groups[1].includes(x.k)||special.includes(x)||focusSet.includes(x)||x.pool==='en')
 return R.mix([...pickS.map(s=>({s,seed:t})),...take(all.filter(x=>groups[3].includes(x.k)),1).map(x=>({id:x.id})),...take(eng,1).map(x=>({id:x.id})),...take(all.filter(x=>groups[2].includes(x.k)),1).map(x=>({id:x.id}))])}
const hot=s=>PAPERS.some(p=>(p.weak||[]).some(w=>w.s===s&&w.hot))?1:0
function daily(){const t=ymd();if(db.day?.d!==t||db.day.v!==PLAN&&!db.day.n){db.day={d:t,v:PLAN,list:plan(),n:0,ok:0};save()}return db.day}
const real=x=>x.s?make(x.s,x.seed):all.find(y=>y.id===x.id)
let isDaily=false
function mix(){const d=daily();round=d.list.map(real).filter(Boolean);if(d.n>=round.length)return bonus();isDaily=true;pos=d.n;score=d.ok;draw()}
function bonus(){const seed=ymd()+'+'+Date.now(),s=[...SID].sort((a,b)=>lv(a)-lv(b)).slice(0,5);start(s.map(x=>make(x,seed)))}
function start(a){isDaily=false;round=shuffle([...a]);pos=score=0;draw()}
function fight(s){start(several(s,3,ymd()+'f'+Date.now()))}
function markSkill(s,ok){const t=ymd(),o=db.sk[s]||{lv:0,r:0,w:0};if(o.d!==t){o.d=t;o.b=o.lv;o.tw=0;o.early=o.lv>=FULL&&o.due>t}
 ok?o.r++:(o.w++,o.tw++);if(ok&&!o.tw&&o.early){db.sk[s]=o;return}o.lv=o.tw?Math.max(0,o.b-1):Math.min(5,o.b+1);o.due=plus(o.tw?1:GAP[o.lv]);db.sk[s]=o}
function markItem(x,ok){const t=ymd();if(!ok){db.ok=db.ok.filter(i=>i!==x.id);if(!db.miss.includes(x.id))db.miss.push(x.id);db.re[x.id]={c:0,d:t};return}
 if(db.miss.includes(x.id)){const r=db.re[x.id]||{c:0};if(r.d!==t){r.c++;r.d=t}db.re[x.id]=r;if(r.c<2)return;db.miss=db.miss.filter(i=>i!==x.id);delete db.re[x.id]}
 if(!db.ok.includes(x.id))db.ok.push(x.id)}
function draw(){done=false;const x=round[pos];location.hash='';if(!x){const fin=isDaily;$('app').innerHTML=`<button onclick="page(current)">返回</button><article><h1>答对 ${score} / ${round.length} 题</h1><p>${fin?'今天的闯关完成了！明天题目会换新，答错的会先出来。':'每只怪每天最多掉一格血，明天再来打，记得更牢。'}</p><div class=row><button class=go onclick="page(0)">看看怪物血量</button><button onclick="bonus()">加练 5 题</button><button onclick="page(5)">错题本</button></div></article>`;scrollTo(0,0);return}
 const mc=!!x.options,num=x.num||['计算','填空','解决问题'].includes(x.k)
 $('app').innerHTML=`<button onclick="page(current)">返回</button><article><small>${x.k}　·　第 ${pos+1} / ${round.length} 题</small><progress value="${pos}" max="${round.length}"></progress>${x.skill?`<div class=bh>${mon(x.skill)}<h2>${esc(x.q)}</h2></div>`:`<h2>${esc(x.q)}</h2>`}${mc?`<div class=opts>${x.options.map((o,i)=>`<button type=button onclick="answer(round[pos].options[${i}])">${'ABCD'[i]}　${esc(o)}</button>`).join('')}</div>`:''}<form onsubmit="answer($('ans')?.value);return false"><div class=row>${mc?'':`<input id=ans ${num?'inputmode=decimal':''} placeholder="${num?'只填数字':x.k==='判断'?'填对或错':'输入答案'}" autocomplete=off autocapitalize=off spellcheck=false aria-label="答案"><button class=go>核对</button>`}<button type=button id=skip onclick="answer('',true)">还不会</button></div></form><div id=feedback role=status></div></article>`
 $('ans')?.focus();scrollTo(0,0)}
function answer(v,skip=false){if(done)return;const x=round[pos],s=String(v??'').trim().replace(/\s+/g,' ');if(!s&&!skip)return
 const num=x.num||['计算','填空','解决问题'].includes(x.k),m=s.match(/^(\d+(?:\.\d+)?)\s*[^\d.]*$/)
 const ok=!skip&&(s===x.a||x.variants?.includes(s)||x.a==='Ms.'&&s==='Ms'||x.k==='选择'&&s.toUpperCase()===x.a||num&&m&&+m[1]===+x.a)
 done=true;if(ok)score++
 if(x.skill){markSkill(x.skill,ok);if(!ok){db.bad.unshift({s:x.skill,q:x.q,a:x.a,h:x.h,mine:s||'还不会',d:ymd()});db.bad.length=Math.min(db.bad.length,60)}}else markItem(x,ok)
 const l=db.log[ymd()]=db.log[ymd()]||{r:0,w:0};ok?l.r++:l.w++
 if(isDaily){db.day.n=pos+1;db.day.ok=score}save()
 document.querySelectorAll('.opts button').forEach((b,i)=>{b.disabled=true;if(x.options[i]===x.a)b.className='y';else if(x.options[i]===s)b.className='n'})
 if($('ans'))$('ans').readOnly=true;document.querySelector('form').hidden=true
 $('feedback').innerHTML=`<div class="fb ${ok?'y':'n'}"><strong>${ok?'答对了！':'正确答案是 '+esc(x.a)}</strong><p style="margin:6px 0 0">${esc(x.h||'')}</p>${x.skill&&!ok?`<p style="margin:6px 0 0">口诀：${SK[x.skill].chant}</p>`:''}</div><button class=go id=next onclick="pos++;draw()">${pos+1===round.length?'查看成绩':'下一题'}</button>`;$('next').focus()}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const zoo=()=>[...new Set(SID.map(s=>SK[s].subject))].map(sub=>`<h3 style="margin:18px 0 0">${sub}</h3><div class=zoo>${SID.filter(s=>SK[s].subject===sub).sort((a,b)=>lv(a)-lv(b)).map(s=>`<button onclick="beastPage('${s}')">${mon(s,got(s)?'got':'')}${SK[s].name}${got(s)?'<span class=hp style="color:#14733f">已收服</span>':hp(s)}</button>`).join('')}</div>`).join('')
function todayTop(){const d=daily(),n=d.list.length
 return `<article><h2>怪物图鉴 · 已收服 ${SID.filter(got).length} / ${SID.length}</h2><p>每只怪有 3 格血。一天答对它的题，掉 1 格；答错，它会回血。三个不同的日子都打赢，才算收服。</p>${zoo()}</article>`}
const heroText=()=>{const d=daily(),n=d.list.length;return d.n>=n?['今日闯关完成！',`答对 ${d.ok} / ${n} 题，明天换新题`,'加练 5 题']:d.n?[`继续闯关，还剩 ${n-d.n} 题`,'答到哪里，都替你记着','继续']:['今日闯关 10 题','数学 5 题　英语 4 题　语文 1 题，答错过的先出场','开始闯关']}
function beast(s,w){const m=SK[s];return `<article class=beast style="--c:${m.color}"><div class=bh>${mon(s,got(s)?'got':'')}<div><h2>${m.name}</h2><p>${m.topic}</p>${got(s)?'<span class=hp style="color:#14733f">已收服</span>':hp(s)}</div></div>${w?`<span class="tag ${w.hot?'hot':''}">${w.no} · ${w.tag}</span><dl class=vs><dt>你写的</dt><dd class=bad>${w.mine}</dd><dt>应该是</dt><dd class=good>${w.right}</dd><dt>怎么中招的</dt><dd>${w.why}</dd></dl>`:''}<p>${m.story}</p><div class=toy id="toy-${s}"></div><p class=chant>口诀：${m.chant}</p><h3>一步一步打败它</h3><ol>${m.steps.map(x=>`<li>${x}</li>`).join('')}</ol><button class=go onclick="fight('${s}')">打它 3 题</button></article>`}
const toys=()=>document.querySelectorAll('.toy').forEach(e=>TOY[e.id.slice(4)]?.(e))
function beastPage(s){let w;for(const p of PAPERS){w=(p.weak||[]).find(x=>x.s===s);if(w)break}$('app').innerHTML=`<button onclick="page(current)">返回</button>`+beast(s,w);toys();scrollTo(0,0)}
function paper(id){const p=PAPERS.find(x=>x.id===id);if(!p||!p.weak)return page(1);current=1;nav();$('app').innerHTML=`<button onclick="page(1)">全部试卷</button><article><small>${p.date}　${p.subject}</small><h1>${p.title}</h1><p>${p.sum}</p><div class=row><button class=go onclick="start([...new Set(PAPERS.find(x=>x.id==='${id}').weak.map(w=>w.s))].map(s=>make(s,ymd()+Date.now())))">每只怪打 1 题</button><button onclick="document.getElementById('good').scrollIntoView({behavior:'smooth'})">看看我已经会的</button></div></article><h2 style="margin:26px 4px 4px">易错的 ${p.weak.length} 只怪</h2>${p.weak.map(w=>beast(w.s,w)).join('')}<h2 style="margin:26px 4px 4px">最后做对了，但有点晃</h2><article>${p.watch.map(w=>`<p><strong style="font-size:17px">${w.no}</strong>　${w.text}</p>`).join('')}</article>${p.watch.filter(w=>w.s).map(w=>beast(w.s)).join('')}${p.notes?`<article><h2>这张卷子的知识点</h2>${p.notes.map(([a,b])=>`<details open><summary>${a}</summary><p style="margin:6px 0 0">${b}</p></details>`).join('')}</article>`:''}<article id=good><h2>你已经掌握的本领</h2><p>这些题这次都做对了。每天还会抽一道来保鲜。</p><div class=good7>${p.strong.map(([a,b,c])=>`<div><b>${a}</b>${b}<br><small>${c}</small></div>`).join('')}</div></article>`
 toys();history.replaceState(null,'','#'+id);scrollTo(0,0)}
function papersPage(){return `<h1>试卷分析</h1><p>每套卷子一份档案，新的在最前面。</p>`+PAPERS.map(p=>`<article><small>${p.date}　${p.subject}</small><h2>${p.title}</h2><p>${p.sum}</p>${p.weak?`<button class=go onclick="paper('${p.id}')">打开分析</button>`:`<button class=go onclick="start(${p.link}.slice(0,16))">重练错题与变式</button>`}</article>`).join('')}
function bookPage(){const w=wrong(),ps=PAPERS.flatMap(p=>(p.weak||[]).map(x=>({...x,p})));const days=Object.keys(db.log).sort().slice(-7)
 return `<h1>错题本</h1><article><h2>试卷错题 · ${ps.filter(x=>!got(x.s)).length} 道还没收服</h2>${ps.map(x=>`<details><summary>${got(x.s)?'已收服　':''}${x.p.date.slice(5)} ${x.p.subject} ${x.no} · ${SK[x.s].topic}</summary><p>写成 ${x.mine}，应该是 ${x.right}。${x.why}</p><button onclick="beastPage('${x.s}')">看讲解</button> <button class=go onclick="fight('${x.s}')">练 3 题</button></details>`).join('')}</article>
<article><h2>单词、语法和语文 · ${w.length} 题</h2><p>在两个不同的日子都答对，才会移出。</p>${w.length?`<button class=go onclick="start(wrong().slice(0,15))">重练${w.length>15?'前 15 题':'全部'}</button>`+w.map(x=>`<details><summary>${x.k} · ${esc(x.q)}${db.re[x.id]?.c?'（再答对 1 天）':''}</summary>${esc(x.a)}　${esc(x.h||'')}</details>`).join(''):'<p>目前没有错题。</p>'}</article>
<article><h2>闯关时答错的题 · 最近 ${Math.min(db.bad.length,20)} 道</h2>${db.bad.slice(0,20).map(x=>`<details><summary>${x.d.slice(5)} · ${esc(x.q)}</summary><p>写成 ${esc(x.mine)}，应该是 ${esc(x.a)}。${esc(x.h)}</p></details>`).join('')||'<p>还没有。</p>'}</article>
<article><h2>给家长</h2><p>${days.length?days.map(d=>`${d.slice(5)} 对 ${db.log[d].r} 错 ${db.log[d].w}`).join('；'):'还没有练习记录。'}</p><p>拍新卷子给 Claude 时，把学习报告一起贴过去，就能按最新情况调整题目。记录只存在这台设备的浏览器里，换设备前先备份。</p><div class=row><button class=go onclick="copyText(report(),this)">复制学习报告</button><button onclick="copyText('YQ1'+btoa(unescape(encodeURIComponent(JSON.stringify(db)))),this)">复制备份码</button><button onclick="$('imp').hidden=false">恢复备份</button></div><div id=imp hidden><textarea id=impt aria-label="备份码" placeholder="把备份码粘贴到这里，会覆盖这台设备上的记录"></textarea><button onclick="restore()">覆盖并恢复</button><p id=impm role=status></p></div></article>`}
function report(){return `学习报告 ${ymd()}\n知识点（血量 0 为收服）：\n`+SID.map(s=>`- ${SK[s].topic}：剩 ${Math.max(0,FULL-lv(s))} 格，累计对 ${db.sk[s]?.r||0} 错 ${db.sk[s]?.w||0}`).join('\n')+`\n近 14 次练习：`+(Object.keys(db.log).sort().slice(-14).map(d=>`${d} 对${db.log[d].r}错${db.log[d].w}`).join('；')||'无')+`\n单词语法语文错题：`+(wrong().map(x=>`${x.q}（${x.a}）`).join('；')||'无')+`\n最近答错：`+(db.bad.slice(0,12).map(x=>`${x.q} 写成 ${x.mine}`).join('；')||'无')}
async function copyText(t,b){const o=b.textContent;try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove()}b.textContent='已复制';setTimeout(()=>b.textContent=o,1500)}
function restore(){try{const v=$('impt').value.trim();if(!v.startsWith('YQ1'))throw 0;const o=JSON.parse(decodeURIComponent(escape(atob(v.slice(3)))));if(!Array.isArray(o.miss)||!Array.isArray(o.ok))throw 0;localStorage.setItem('winter5',JSON.stringify(o));location.reload()}catch(e){$('impm').textContent='备份码不完整，请重新复制。'}}
