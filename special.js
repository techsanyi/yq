const special = `J 篇|___ — I work at a TV station.|Where do you work now?|What do you do?|Where do you live?|答句给出工作地点，用 Where 提问。
J 篇|Do you work at this bank?|Yes, I do.|Yes, I am.|Yes, I can.|Do 开头的问句用 do 回答。
K 篇|We are going to clean our house. Can you help? — Sure. ___|What can I do?|Where are you from?|What’s your name?|答应帮忙后，接着询问任务。
K 篇|Please put your books away. — ___|All right.|Here I am.|It’s a book.|All right 表示接受任务。
专项四|What ___ mess! Let’s tidy up.|a|an|the|固定说法 What a mess!
专项四|Look! ___ Eiffel Tower is in Paris.|The|An|A|埃菲尔铁塔前用定冠词 the。
专项四|Is this your father’s car? — No, it’s my ___.|uncle’s|uncle|uncles|用所有格表示叔叔的车。
专项四|The girl ___ my right is my best friend.|on|at|in|在我右边用 on my right。
专项四|Look! The students ___ the classroom now.|are cleaning|clean|cleans|now 提示正在进行，主语是复数。
专项四|What ___ your uncle do? — He writes stories.|does|do|is|第三人称单数用 does 提问。
专项四|Is this notebook ___? — No. Mine is in my bag.|yours|your|you|空格后没有名词，用名词性物主代词。
专项四|Who protects animals in nature reserves?|Wildlife rangers|Reporters|Cooks|野生动物保护员在自然保护区保护动物。
Unit 1|What takes the children around the world in the story?|A VR centre|A taxi|A train|故事从虚拟现实体验中心开始。
Unit 1|Where does the royal family live in the London scene?|Buckingham Palace|The Forbidden City|The Taj Mahal|伦敦一站介绍了白金汉宫。
Unit 1|What colour are the guards’ uniforms in the story?|Red|Blue|Green|原文是 the guards in red。
Unit 2|Why can’t Monkey be a firefighter?|The fire hose is too heavy.|He is too noisy.|He is too slow.|消防水带对小猴来说太重了。
Unit 2|How about ___ a taxi driver?|being|be|to be|介词 about 后接动词的 -ing 形式。
Unit 2|Monkey runs fast. What does Parrot suggest last?|A football player|A singer|A firefighter|鹦鹉最后根据小猴跑得快的特点推荐足球运动员。
Unit 3|Where does Mum teach?|At a primary school|At a bank|At a hospital|妈妈在小学当老师。
Unit 3|What can Mum make at home?|Delicious jiaozi|A schoolbag|A sun cap|故事用包饺子表现妈妈像厨师。
Unit 3|She ___ care of me when I’m ill.|takes|take|taking|She 是第三人称单数，take care of 表示照顾。
Unit 4|Where is Monkey taking the things?|Hope School|A TV station|A VR centre|小猴给希望学校的孩子送东西。
Unit 4|Who finds the schoolbag?|Mimi|Lucky|Miss Bird|Mimi 捡到书包后问了熊先生。
Unit 4|Lucky asks Mr Elephant, “Is this your ___?”|umbrella|sun cap|schoolbag|Lucky 捡到雨伞，Miss Bird 看到遮阳帽。
Unit 5|Sam wants someone to play games with ___.|him|he|his|介词 with 后接宾格 him。
Unit 5|Everyone ___ busy, so Sam decides to help.|is|are|am|everyone 作主语时按单数处理。
Unit 5|What does Sam do in the kitchen?|He does the dishes.|He cleans the windows.|He plays games.|厨房里 Sam 拿了洗碗巾帮爸爸洗碗。
Unit 6|What is Henry good at?|Painting|Reading aloud|Singing|Henry 擅长绘画，朗读时有困难。
Unit 6|Why does Miss Brown hold an art show?|To help Henry feel more confident.|To teach football.|To sell paintings.|老师希望 Henry 通过展示特长变得更自信。
Unit 6|What happens to Henry at the art show?|He wins first place.|He loses his picture.|He reads a story.|Henry 的画得了第一名，他高兴得哭了。`.split('\n').map(line=>{
 const [tag,q,a,b,c,h]=line.split('|'),k='今日专项 · '+tag
 return {id:k+q,k,q,a,h,options:[a,b,c]}
})
all.push(...special)
function pick(i){if(done)return;$('ans').value=round[pos].options[i];grade()}
function choices(x){
 if(!x?.options)return
 const box=$('ans').parentElement
 $('ans').hidden=true;$('submit').hidden=true
 const list=document.createElement('div')
 list.style='display:grid;gap:10px;margin-bottom:16px'
 list.innerHTML=shuffle([0,1,2]).map((i,j)=>`<button type="button" style="text-align:left" onclick="pick(${i})">${'ABC'[j]}　${x.options[i]}</button>`).join('')
 box.before(list)
}

const vocab = [
'forest 森林|be from 来自（be 开头）|come from 来自（come 开头）|build 建造|built build 的过去式|building 建筑物|hope 希望|summer 夏天|garden 花园|lake 湖|its 它的|people 人们|design 设计|sea 海|place 地方|show 演出|nation 国家（n 开头）|national 国家的|nature 大自然|natural 自然的|wild 野生的|climb 攀爬|hill 小山|special 特别的|centre 中心|take 带走，拿|where 在哪里|any 任何|try 尝试|sure 当然',
'great 伟大的|now 现在|amazing 令人惊讶的|amaze 使惊讶（动词）|there is 某地有（后接单数）|there are 某地有（后接复数）|other 其他的|royal 皇家的|live 居住|guard 卫兵|in red 穿着红衣服|their 他们的|girl 女孩|colour 颜色|colourful 多彩的|clothes 衣服|world 世界|look like 看起来像|France 法国|the UK 英国（缩写，带冠词）|classmate 同班同学|be famous for 因……而著名（be 开头）|there 那里|here 这里|first 首先|then 然后|finally 最后（f 开头）'
].map((line,i)=>line.split('|').map(item=>{
 const [,a,q]=item.match(/^([a-zA-Z ]+) (.+)$/),k='生词默写 · 笔记 '+(i+1)
 return {k,q,a,id:k+a,h:'注意拼写 · '+a.split(' ').map(w=>w.split('').join(' ')).join(' / '),variants:({colour:['color'],colourful:['colorful'],centre:['center'],'the UK':['the U.K.']})[a]||[]}
}))
const drill=`5|The two ___ rooms are on the second floor.|girls’|girl’s|girls|两位女孩的房间。先写复数 girls，再在 s 后加撇号。
5|These are the two ___ designs for the new garden.|guards’|guard’s|guards|两位卫兵的设计，用复数所有格 guards’。
19|My father often works ___ night.|at|in|on|固定搭配 at night，和 in the morning 对比记忆。
19|The guards work ___ night and sleep ___ the day.|at · in|in · at|on · in|在夜间 at night，在白天 in the day。
20|The bank is ___ the hospital and the bookshop.|between|behind|on|看见两个地点用 and 连接，表示在两者之间用 between。
20|The lake is ___ the forest and the hill.|between|under|behind|between A and B 表示在 A 和 B 之间。
28|My sister always ___ her room tidy.|keeps|keep|keeping|always 表示习惯，my sister 是第三人称单数。
28|My classmate often ___ colourful buildings.|designs|design|designing|一个同学经常设计建筑，design 加 s。
30|Where is he? He ___ now. He often ___ here.|is studying · studies|studies · is studying|is studying · study|现在用 is studying，经常用 studies，注意 y 变 i 加 es。
30|Look! The girl ___ a hill. She often ___ here.|is climbing · climbs|climbs · is climbing|is climbing · climb|Look 提示正在爬，often 提示平时的习惯。
31|Listen! The twins ___ now. They often ___ together.|are singing · sing|sing · are singing|is singing · sings|双胞胎是两个人，进行时用 are，平时用 sing。
31|Look! The guards ___ by the lake. They usually ___ in the forest.|are walking · walk|walk · are walking|is walking · walks|复数主语 guards，注意现在与平时的区别。
36|Whose hair is ___, Lily’s or Lucy’s? — Lucy’s. ___ is longer than mine.|longer · Hers|long · Hers|longer · Her|两人比较用 longer。Hers 代替 Lucy’s hair。
36|This is ___ design. The colourful one is ___. (she)|her · hers|hers · her|she · her|名词前用 her，单独表示她的设计用 hers。
42|Cairo is the ___ of Egypt.|capital|farm|station|capital 在这里指首都，开罗是埃及首都。
42|Paris is the capital of ___. It is famous for the Eiffel Tower.|France|the UK|Egypt|法国 France 的首都是巴黎 Paris。
代词|The girls designed the garden by ___.|themselves|themself|their|复数 they 的反身代词是 themselves。
代词|We built the tree house by ___.|ourselves|ourself|ours|we 的反身代词是 ourselves。
代词|The cat is washing ___ face.|its|it’s|itself|its 表示它的，it’s 是 it is 或 it has 的缩写。
代词|I like the guards. Please take a photo of ___.|them|they|their|介词 of 后接宾格 them。
代词|The hats belong to the guards. These hats are ___.|theirs|their|them|theirs 可以独立使用，等于 their hats。
代词|Please show ___ your design. (I)|me|my|mine|show 后用宾格 me。
代词|This is Ben. I often help ___ climb the hill.|him|he|his|help 后接宾格 him。
代词|Is this ___ picture? — Yes, it’s mine.|your|yours|you|picture 前用 your，提问时可以说 Is this picture yours?
听力|Sam takes out his ___. “We can play games!”（按故事原文）|game|games|gaming|原文先说拿出一个游戏 game，后面才说 play games。`.split('\n').map(line=>{
 const [tag,q,a,b,c,h]=line.split('|'),k=/^\d+$/.test(tag)?'专项四 · 第 '+tag+' 题':tag+' · 加练'
 return {k,q,a,h,id:k+q,options:[a,b,c]}
})
const focusSet=[...drill,...vocab.flat()]
all.push(...focusSet)
function focusCard(){
 const pending=focusSet.filter(x=>!db.ok.includes(x.id))
 return `<article style="border-left:6px solid #21a58a"><small>12 月 23 日 · 已掌握 ${focusSet.length-pending.length} / ${focusSet.length}</small><h2>专项四错题 × 重点生词</h2><p>先重做 8 道错题，再用笔记里的词换个情境练一次。每组默写分两次完成也可以。</p><div class=row><button class=go onclick="start(drill.slice(0,16))">错题与变式 · 16 题</button><button onclick="start(drill.slice(16))">代词与听力原文 · 9 题</button><button onclick="start([...drill, ...vocab.flat()].filter(x=>!db.ok.includes(x.id)).slice(0,10))" ${pending.length?'':'disabled'}>未掌握练 10 题</button></div><h3 style="margin-top:18px">看中文，默写英文</h3><div class=row>${vocab.map((v,i)=>[0,15].map((j,m)=>`<button onclick="start(vocab[${i}].slice(${j},${j+15}))">笔记 ${i+1} · ${m?'下':'上'}（${v.slice(j,j+15).length}）</button>`).join('')).join('')}</div><details><summary>复习提醒 · 4 处易错点</summary>在夜间用 at night。她的书是 her book，单独说“她的”用 hers。我们自己用 ourselves，他们自己用 themselves。</details></article>`
}
