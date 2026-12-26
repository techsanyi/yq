const poems = [
['乞巧','唐 · 林杰','七夕今宵看碧霄，牵牛织女渡河桥。家家乞巧望秋月，穿尽红丝几万条。','七夕的传说里，牛郎织女在银河上相会。地上的人向织女求一双巧手，试着在月光下穿针。诗人先仰头看天，再低头看线。“几万条”是在夸人多、线多。','抬头看夜空｜想象鹊桥｜家家望月｜低头穿线','宵霄渡乞穿','今宵是今晚，宝盖头。碧霄是天空，雨字头。'],
['示儿','宋 · 陆游','死去元知万事空，但悲不见九州同。王师北定中原日，家祭无忘告乃翁。','陆游临终前留给儿子一件特别的嘱托。将来宋军收复中原，家祭时别忘了告诉父亲。他先说万事都放下了，紧接着用一个“但”字，说出唯一放不下的心愿。','万事放下｜唯独遗憾｜盼着收复｜叮嘱儿子','元州祭乃翁','元同“原”，按课本写元。家祭是祭告祖先，乃翁就是你们的父亲。'],
['题临安邸','宋 · 林升','山外青山楼外楼，西湖歌舞几时休？暖风熏得游人醉，直把杭州作汴州。','北宋都城汴京失守后，南宋朝廷驻在临安，也就是杭州。读到西湖的歌舞，先别急着说美。诗人问“几时休”，是在提醒沉醉于享乐的人，怎么把故都忘了？和《示儿》对读，一位在盼，一位在问。','看山楼｜问歌舞｜闻暖风｜想故都','休熏醉杭汴','杭州和汴州都用州。汴读 biàn，左边是三点水。'],
['己亥杂诗','清 · 龚自珍','九州生气恃风雷，万马齐喑究可哀。我劝天公重抖擞，不拘一格降人材。','龚自珍经过镇江时，见到人们祭祀玉皇和风神、雷神。他借这个机会向天公提了一个请求，希望各种各样的人才都能有机会出头。想象风雷那么响，万匹马却都不出声，反差有多大！','风雷响｜万马静｜劝天公｜降人材','恃喑擞拘材','恃是依靠，喑是沉默。课本末字用木字旁的“材”。'],
['游子吟','唐 · 孟郊','慈母手中线，游子身上衣。临行密密缝，意恐迟迟归。谁言寸草心，报得三春晖。','把自己想成将要远行的孩子。妈妈一针一针把衣服缝得很牢，因为她不知道你什么时候回来。诗的最后，孩子变成一棵小草，母爱变成整个春天的阳光。小草怎么报答得完呢？','母亲手中｜孩子身上｜针脚密｜怕晚归｜小草｜春光','慈游密缝迟晖','密密写针脚，迟迟写归期。晖是阳光，用日字旁。'],
['山居秋暝','唐 · 王维','空山新雨后，天气晚来秋。明月松间照，清泉石上流。竹喧归浣女，莲动下渔舟。随意春芳歇，王孙自可留。','王维也擅长画画。试着画这幅雨后山景，先画月光和泉水。人藏在竹林里，怎么知道她们回来了？听竹林里的笑声。船藏在莲叶后，怎么知道它经过了？看莲叶在动。','雨停｜秋晚｜月照｜泉流｜竹林响｜莲叶动｜春花谢｜我留下','照泉喧浣莲渔歇','浣女是洗衣的女子。先听见竹喧，再看见莲动。渔舟用渔。'],
['枫桥夜泊','唐 · 张继','月落乌啼霜满天，江枫渔火对愁眠。姑苏城外寒山寺，夜半钟声到客船。','想象你是夜里停船的旅人。姑苏就是今天的苏州。月亮落了，乌鸦还在叫，水面有点点渔火。闭上眼，远处寒山寺的钟声一直传到船上。开头和结尾都能听见声音。','天上月与乌鸦｜江边枫与火｜城外寺庙｜船上听钟','乌啼霜枫渔愁眠姑寺钟船','乌比鸟少一点。江枫是树，渔火是渔船上的灯火。愁是秋下有心。'],
['早春呈水部张十八员外','唐 · 韩愈','天街小雨润如酥，草色遥看近却无。最是一年春好处，绝胜烟柳满皇都。','题目里的张十八是韩愈的朋友张籍。把这首诗当作写给朋友的赏春邀请。远处看，草地绿蒙蒙的，走近了，小芽稀稀疏疏，绿色好像消失了。韩愈偏爱这个刚刚冒头的春天。','小雨落｜远近看草｜一年最好｜胜过满城柳','润酥遥却绝皇','遥看和近看相对。皇都是京城，用皇，别写成黄。'],
['渔歌子','唐 · 张志和','西塞山前白鹭飞，桃花流水鳜鱼肥。青箬笠，绿蓑衣，斜风细雨不须归。','这是一首词。先给画面上色，白鹭、粉色桃花、青色斗笠、绿色蓑衣。下雨了，渔人为什么还不回去？头上身上都有雨具，他舍不得离开眼前的春景。','看天｜看水｜戴帽｜披衣｜留在雨里','塞鹭鳜箬笠蓑须','鳜读 guì，鱼字旁。箬笠是竹制的，两个字都有竹字头。不须归的须没有雨字头。'],
['观书有感（其一）','宋 · 朱熹','半亩方塘一鉴开，天光云影共徘徊。问渠那得清如许？为有源头活水来。','朱熹写读书，整首诗却没出现一个“书”字。他让你先看一口像镜子一样的池塘，连云影都照得清。水为什么这么清？因为不断有活水流进来。每天读到的新知识，就像流进心里的水。','池塘如镜｜云影移动｜问为何清｜答活水来','亩塘鉴徘徊渠那源','鉴是镜子。那读 nǎ，课本写那。渠在这里指方塘。'],
['古人谈读书（一）','《论语》选句','知之为知之，不知为不知，是知也。敏而好学，不耻下问。默而识之，学而不厌，诲人不倦。我非生而知之者，好古，敏以求之者也。吾尝终日不食，终夜不寝，以思，无益，不如学也。','《论语》记录了孔子和弟子等人的言行。想象一位同学问，老师也有不知道的事吗？孔子说自己并非生来就懂。他还谈到，曾经整天不吃、整夜不睡地想，结果还不如去学习。','诚实说知道多少｜敢问｜记、学、教｜主动求知｜思考还要学习','知耻识厌诲倦寝益','是知也的知读 zhì。默而识之的识也读 zhì。诲是教导，左边是言字旁。'],
['古人谈读书（二）','宋 · 朱熹','余尝谓读书有三到，谓心到、眼到、口到。心不在此，则眼不看仔细，心眼既不专一，却只漫浪诵读，决不能记，记亦不能久也。三到之中，心到最急。心既到矣，眼口岂不到乎？','试一次小实验。嘴里读一句话，心里却想着晚饭，再合书复述。接着专心想画面、看清字、读出声，再试一次。朱熹说心到最重要，因为心一走神，眼和口就容易跟着走神。','列出三到｜走神的后果｜哪一到最重要｜反问收尾','尝谓既漫诵决亦矣岂','先心、再眼、再口。用决不能，末句先矣后乎。']
].map(([title,author,text,story,steps,chars,hint],i)=>({title,author,text,story,steps,chars,hint,i,lines:text.match(i>9?/[^。？]+[。？]/g:/[^，。？]+[，。？]/g)}))
const plain=s=>s.replace(/[\s，。！？、,.!?；;：“”‘’"']/g,'')
const lineKey=(i,j)=>i+'-'+j
const ledger=()=>db.poetry??={}
const pending=(type='')=>Object.entries(ledger()).filter(([id,v])=>v.count&&v.days.length<2&&id.startsWith(type)).sort((a,b)=>b[1].count-a[1].count)
const makePoem=(i,j,c=-1)=>({i,j,c,id:(c<0?'L':'C')+lineKey(i,j)+(c<0?'':'-'+c)})
const linesFor=i=>poems[i].lines.map((_,j)=>makePoem(i,j))
const charsFor=i=>linesFor(i).flatMap(({j})=>[...plain(poems[i].lines[j])].flatMap((ch,c)=>poems[i].chars.includes(ch)?[makePoem(i,j,c)]:[]))
function pHome(){return `<article class=verse><small>语文　/　课本背诵</small><h2>古诗词与小古文</h2><p>10 首诗词 · 2 篇读书短文　先听故事，再落笔。</p><div class=row><button class=go onclick="shelf()">选篇背诵</button><button onclick="practice(shuffle(poems.flatMap(p=>charsFor(p.i))).slice(0,8))">随机练 8 个字</button><button onclick="page(5)">待复习 · ${pending().length}</button></div></article>`}
function pView(html){current=3;nav();$('app').innerHTML=html;scrollTo(0,0)}
function shelf(){pView(`<button onclick="page(3)">返回语文</button><h1>古诗文书架</h1><p>按课本顺序选篇。进度按默写通过的句子计算。</p><div class=grid>${poems.map(p=>`<button onclick="readPoem(${p.i})"><small>${p.author}　${[1,6].includes(p.i)?'★ 课本默写':''}</small><b>${p.title}</b><small>已通过 ${linesFor(p.i).filter(x=>ledger()[x.id]?.pass).length} / ${p.lines.length} 句</small></button>`).join('')}</div>`)}
function readPoem(i){const p=poems[i];pView(`<div class=row><button onclick="shelf()">书架</button><button onclick="readPoem(${(i+1)%12})">下一篇</button></div><article class=verse><small>${p.author}</small><h1>${p.title}</h1><div class=stanza>${p.lines.map((s,j)=>`<button onclick="this.classList.toggle('covered')" aria-label="遮住或显示第${j+1}句">${s}</button>`).join('')}</div><div class=row><button onclick="cover(true)">遮住背诵</button><button onclick="cover(false)">显示全文</button></div><small>点任意一句，单独揭晓或遮住。</small></article><article><h2>故事里的线索</h2><p>${p.story}</p><div class=row>${p.steps.split('｜').map((x,n)=>`<span class=cue>${n+1}　${x}</span>`).join('')}</div><p style="margin-top:16px">${p.hint}</p><div class=row><button class=go onclick="practice(linesFor(${i}))">逐句默写</button><button onclick="practice(shuffle(charsFor(${i})))">易错字填空</button></div></article>`)}
function cover(flag){document.querySelectorAll('.stanza button').forEach(b=>b.classList.toggle('covered',flag))}
function compareText(a,s){
 const d=Array.from({length:a.length+1},(_,i)=>Array.from({length:s.length+1},(_,j)=>i+j))
 for(let i=1;i<=a.length;i++)for(let j=1;j<=s.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==s[j-1]))
 let i=a.length,j=s.length,out=[]
 while(i||j){
 if(i&&j&&a[i-1]===s[j-1]){i--;j--;continue}
 if(i&&j&&d[i][j]===1+d[i-1][j-1])out.push([--i,s[--j]])
 else if(i&&d[i][j]===1+d[i-1][j])out.push([--i,''])
 else out.push([-1,s[--j]])
 }
 return out.reverse()
}
let pq,pi,pr,paperMarks,locked
function practice(items){if(!items.length)return page(5);pq=items;pi=pr=0;pDraw()}
function pDraw(){
 const x=pq[pi];locked=false;paperMarks=new Set()
 if(!x)return pView(`<article><h1>答对 ${pr} / ${pq.length} 题</h1><p>错字和错句已分别记录。隔天再练两次，看看能否记牢。</p><div class=row><button class=go onclick="shelf()">回书架</button><button onclick="page(5)">看错题本</button><button onclick="practice(pq)">再练一遍</button></div></article>`)
 const p=poems[x.i],line=p.lines[x.j],one=x.c>=0
 let n=0
 const prompt=one?[...line].map(ch=>plain(ch)&&n++===x.c?'＿':ch).join(''):x.j?'接着写下一句　'+p.lines[x.j-1]:'默写开头第一句'
 pView(`<button onclick="shelf()">回书架</button><article><small>${p.title} · ${p.author}　${pi+1} / ${pq.length}</small><progress value="${pi}" max="${pq.length}"></progress><h2>${prompt}</h2><p>${one?'补一个字':'第 '+(x.j+1)+' 句，共 '+plain(line).length+' 字，标点可不写'}</p><form id=pform><input id=pinput maxlength=100 aria-label="默写答案" placeholder="输入答案" autocomplete=off><button class=go>核对</button></form><div id=paperBox><button onclick="revealPaper()">已写在纸上，自己核对</button></div><div id=presult role=status></div></article>`)
 $('pform').onsubmit=e=>{e.preventDefault();const s=plain($('pinput').value);if(s)pGrade(s.slice(0,100))};$('pinput').focus()
}
function revealPaper(){
 const x=pq[pi],a=plain(poems[x.i].lines[x.j]);$('pform').hidden=true
 $('paperBox').innerHTML=`<p>点选写错或漏写的字，再点记录。完全正确就直接记录。</p>${[...a].map((ch,c)=>`<button ${x.c>=0&&x.c!==c?'disabled':''} class=ink aria-pressed=false onclick="toggleInk(this,${c})">${ch}</button>`).join('')}<div class=row><button class=go id=paperSave onclick="pGrade(null)">全部正确</button>${x.c<0?'<button onclick="pGrade(null,true)">有多写的字</button>':''}</div>`
}
function toggleInk(b,c){if(paperMarks.has(c))paperMarks.delete(c);else paperMarks.add(c);b.setAttribute('aria-pressed',paperMarks.has(c));$('paperSave').textContent=paperMarks.size?'记录错字':'全部正确'}
function note(x,ok,mine){
 const rec=ledger()[x.id]??={...x,count:0,days:[]}
 rec.pass=ok
 if(!ok){rec.count++;rec.mine=mine;rec.days=[];rec.last=ymd()}
 else if(rec.count&&rec.last!==ymd()&&!rec.days.includes(ymd()))rec.days.push(ymd())
}
function pGrade(s,extra=false){
 if(locked)return;locked=true
 const x=pq[pi],p=poems[x.i],a=plain(p.lines[x.j]),one=x.c>=0
 const diff=s===null?[...paperMarks].map(c=>[c,'纸上写错']):compareText(one?a[x.c]:a,s).map(([c,m])=>[one?x.c:c,m])
 const ok=!extra&&!diff.length
 if(ok)pr++
 const bad=new Set(diff.filter(([c])=>c>=0).map(([c])=>c))
 const detail=diff.map(([c,m])=>c<0?'多写了“'+m+'”':m==='纸上写错'?'复习“'+a[c]+'”':m?'把“'+a[c]+'”写成了“'+m+'”':'漏写“'+a[c]+'”').join('，')+(extra?' 多写了字':'')
 if(!one)note(x,ok,detail)
 for(let c=0;c<a.length;c++)if((one&&c===x.c)||(!one&&(bad.has(c)||ok&&ledger()[makePoem(x.i,x.j,c).id])))note(makePoem(x.i,x.j,c),!bad.has(c),s===null?'纸上写错':diff.find(d=>d[0]===c)?.[1]||'漏写')
 const log=db.log[ymd()]??={r:0,w:0};ok?log.r++:log.w++;save()
 $('pform').hidden=true;$('paperBox').hidden=true
 $('presult').innerHTML=`<h3>${ok?'答对了！':'已记入错题本'}</h3><p>${esc(detail)}</p><h2>${[...a].map((ch,c)=>bad.has(c)?'<mark>'+ch+'</mark>':ch).join('')}</h2><p>${p.hint}</p><button class=go onclick="pi++;pDraw()">${pi+1===pq.length?'看成绩':'下一题'}</button>`
}
function pBook(){
 return `<article class=verse><h2>古诗文 · 错字与错句</h2><p>在答错之后的两个不同日期答对，就能移出待练。纸上默写请点选错字。</p>${['C','L'].map(type=>{
 const list=pending(type),title=type==='C'?'错字':'错句'
 return `<h3>${title} · ${list.length} 项待练</h3>${list.length?`<button class=go onclick="practice(pending('${type}').map(e=>e[1]))">专项重练</button>`:''}${list.map(([,v])=>{
 const p=poems[v.i],a=plain(p.lines[v.j])
 return `<details><summary>${v.c<0?p.lines[v.j]:a[v.c]} · ${p.title}　错 ${v.count} 次</summary>原句　${p.lines[v.j]}<br>上次　${esc(v.mine)}　·　复习 ${v.days.length}/2<br><button onclick="practice([makePoem(${v.i},${v.j},${v.c})])">单独练习</button></details>`
 }).join('')}`
 }).join('')}<button onclick="shelf()">去书架练习</button></article>`
}
