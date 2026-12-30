// 英语错题怪（专项一）。题目由“句子零件”拼出来，按日期变化。以后有新的英语错因，照着加一只。
const enPick=rows=>R=>{const [q,a,h,...o]=R.p(rows);return{q,a,h,num:false,options:o.length?[a,...o]:undefined}}
const split=s=>s.trim().split('\n').map(l=>l.split('|'))
const pickToy=rows=>el=>{let k=0;const f=()=>{el.innerHTML=`<div class=row>${rows.map((r,i)=>`<button type=button class="${i===k?'go':''}">${r[0]}</button>`).join('')}</div><p class=big>${rows[k][1]}</p><p>${rows[k][2]}</p>`;el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{k=i;f()})};f()}

const NOUN=split(`box|boxes|x 结尾，加 es。|Whose pencil ___ are these?|boxs|boxies
foot|feet|foot 是不规则变化，中间的 oo 变成 ee。|My brother has two big ___.|foots|feets
duty|duties|辅音字母加 y 结尾，去 y 变 i 加 es。|We all have home ___ to do.|dutys|dutyes
story|stories|辅音字母加 y 结尾，去 y 变 i 加 es。|He writes children’s ___.|storys|storyes
country|countries|辅音字母加 y 结尾，去 y 变 i 加 es。|I want to visit many ___.|countrys|countryes
family|families|辅音字母加 y 结尾，去 y 变 i 加 es。|Many ___ come to the park on Sundays.|familys|familyes
factory|factories|辅音字母加 y 结尾，去 y 变 i 加 es。|There are two ___ near the lake.|factorys|factoryes
dish|dishes|sh 结尾，加 es。|Sam can do the ___ after dinner.|dishs|dishies
class|classes|s 结尾，加 es。|We have six ___ today.|classs|classies
watch|watches|ch 结尾，加 es。|These two ___ are new.|watchs|watchies
bus|buses|s 结尾，加 es。|Look! There are three ___ at the station.|buss|busies
child|children|child 是不规则变化，加 ren。|The ___ are singing now.|childs|childrens
woman|women|woman 是不规则变化，a 变 e。|Those two ___ are doctors.|womans|womens
man|men|man 是不规则变化，a 变 e。|The three ___ are guards.|mans|mens
tooth|teeth|tooth 和 foot 一样，oo 变 ee。|I brush my ___ every day.|tooths|teeths
photo|photos|photo 直接加 s。|She takes many ___ in the garden.|photoes|photoies
boy|boys|y 前面是元音字母 o，直接加 s。|The two ___ behind us are twins.|boies|boyes
toy|toys|y 前面是元音字母 o，直接加 s。|Please put your ___ away.|toies|toyes
job|jobs|一般情况直接加 s。|These are all great ___.|jobes|jobies
place|places|以 e 结尾，直接加 s。|There are many famous ___ in the world.|placees|placies
building|buildings|一般情况直接加 s。|The ___ in Beijing are amazing.|buildinges|buildingies
nurse|nurses|以 e 结尾，直接加 s。|The two ___ work at the hospital.|nursees|nursies`)
const VERB=split(`like|likes|stories
clean|cleans|the bedroom every day
read|reads|books after school
try|tries|hard every day
tidy|tidies|the study on Sundays
study|studies|hard every day
do|does|the dishes after dinner
go|goes|to the park on Sundays
wash|washes|the clothes on Sundays
watch|watches|TV after dinner
play|plays|games after school
help|helps|other people
want|wants|to visit London
have|has|a happy family
keep|keeps|the classroom tidy
know|knows|a lot`)
const ONE=['Everyone','Everyone','My sister','Jiaming','Our teacher','Her brother','Henry'],MANY=['The twins','My parents','The students','We','They']
const sRule=(v,s)=>s==='has'?'have 的三单是 has。':/ies$/.test(s)&&/y$/.test(v)?'辅音字母加 y 结尾，去 y 变 i 加 es。':/es$/.test(s)&&!/e$/.test(v)?'这个词要加 es。':'直接加 s。'
const ING=split(`dance|dancing|
swim|swimming|in the sea
run|running|in the park
put|putting|things in order
write|writing|stories
make|making|jiaozi
take|taking|photos
drive|driving|a taxi
read|reading|books
play|playing|games
paint|painting|pictures
clean|cleaning|the windows
sing|singing|songs
cook|cooking|dinner
tidy|tidying|the bedroom`)
const iRule=(v,g)=>/e$/.test(v)?`${v} 末尾的 e 不发音，去掉 e 再加 ing。`:g.length===v.length+4?`${v} 结尾是“辅音＋元音＋辅音”，双写最后一个字母再加 ing。`:/y$/.test(v)?'加 ing 时 y 不用变，直接加。':'直接加 ing。'
const OWN=split(`I|my|我的
you|your|你的，你们的
he|his|他的
she|her|她的
we|our|我们的
they|their|他们的`)
const HEAD=split(`Look at the dog! ___ eyes are big.|it|Its
This is a bird. ___ colour is blue.|it|Its
This is my friend Rosa. ___ hair is long.|she|Her
That boy is Ken. ___ picture is great.|he|His
We tidy up every day. ___ classroom looks beautiful.|we|Our
The twins are on duty. ___ names are Zane and Ricky.|they|Their
I’m from China. ___ name is Haoran.|I|My
Here is your schoolbag. ___ pens are in it.|you|Your
Look! ___ books are on the desk.|this|These
Look over there! ___ buildings are amazing.|that|Those
They sing and dance so well. ___ happy they are!|how|How
We are in the UK now. ___ is London.|this|This`)
const TWIN=split(`The park is a good ___ to see wild animals.|place|place 是地方。a 后面用单数。|please|places
A tidy space, a happy ___.|place|place 是地方。前面有 a，不能加 s。|please|places
Can you help me, ___?|please|please 是请，常放在句尾。|place|places
___ put your books away.|Please|Please 是请，放在句首，首字母大写。|Place|Places
There are many famous ___ in the world.|places|many 后面用复数 places。|place|please
This is a quiet ___. I like it.|place|a quiet 后面跟单数名词 place。|places|please
I want to go to more ___!|places|more 表示更多，用复数 places。|place|please
Quiet, ___. My father is sleeping.|please|请安静，用 please。|place|places
The bird is singing. Sorry, I can’t ___ it.|hear|hear 是听到了，后面直接跟东西。|listen|listens
___! The bird is singing.|Listen|Listen 是叫你注意听的动作。|Hear|Place
I like to ___ to music.|listen|listen 后面有 to 才能接宾语。|hear|look
It’s too noisy. I can’t ___ you.|hear|听不见你，用 hear，中间没有 to。|listen|see
Please ___ to your teacher.|listen|看到 to，就选 listen。|hear|place
Can you ___ that? It’s a bird.|hear|能听到吗？that 前没有 to，用 hear。|listen|look
Jiaming wants to be a reporter ___ his father.|like|这里的 like 是“像……一样”。|likes|look
She looks ___ her mother.|like|look like 是看起来像。|likes|at
He is a doctor. He helps sick ___.|people|people 已经是复数，不加 s。|peoples|place
We should study ___ and learn a lot.|hard|study hard 是努力学习。|hardly|heavy`)
const CLUE=split(`“No, it isn’t,” Mrs Panda ___.|answers|前面是人，后面是她说的话，中间缺动作：回答。|missing|yours
Monkey can’t find his things. His things are ___.|missing|are 后面要一个说明状态的词：不见了。|answers|sees
Mr Bear ___, “No, it isn’t my schoolbag.”|answers|引号里是说的话，缺的是动作“回答”。|missing|going
My pen is ___. Where is it?|missing|在问它在哪儿，说明笔不见了。|answers|fast
Miss Bird ___ a sun cap on the ground.|sees|Miss Bird 是一个人，后面有东西，缺动作 sees。|missing|yours
Monkey is ___ to Hope School.|going|is 和 to 中间，缺正在做的动作 going。|goes|fast
Monkey runs very ___.|fast|very 后面说明跑得怎么样。|going|children
Are these things ___? — Yes, they are mine.|yours|后面没有名词，用能单独站的 yours。|your|you
Is this ___ sun cap?|your|后面有名词 sun cap，用 your。|yours|you
（两个人都）___ my parents love me.|Both|my parents 是两个人，“两个都”用 Both。|Sometimes|Then
___ she is a doctor and a nurse at home.|Sometimes|不是一直都是，用“有时候”。|Both|Don’t
I love my parents and they love me. I love ___.|them|love 后面用宾格 them。|they|their
Monkey wants to be a singer. ___ he is too noisy.|But|前后意思相反，用 But。|Then|Both
Monkey is sad. ___ Parrot has another idea.|Then|接着发生下一件事，用 Then。|Both|How
___ worry, Monkey.|Don’t|叫别人“不要”，用 Don’t 开头。|But|How
___ about being a taxi driver?|How|How about 是“……怎么样”。|What’s|Then
Monkey, stop ___! Our ears hurt!|singing|stop 后面接 -ing，停下正在做的事。|sing|sings
The royal family ___ here.|lives|句子缺动作，课文里用 lives。|life|colourful
Their clothes are so ___.|colourful|so 后面要一个形容词。|colours|countries
___ happy they are!|How|happy 是形容词，感叹句用 How。|What|This`)

Object.assign(SK,{
plural:{subject:'英语',name:'复数分身怪',topic:'名词变复数',color:'#ef8354',ear:1,
 story:'一个东西变成很多个，就像游戏里放出<b class=in>分身</b>。大多数单词的分身只要加 s。x、s、sh、ch 结尾的词，直接加 s 念不顺，要加 <b class=in>es</b>。辅音加 y 的词，y 会变成 i，再加 es。最狡猾的是 foot，它不加尾巴，直接<b class=in>换肚子</b>：oo 变 ee。',
 chant:'x s sh ch，加上 es；辅音加 y，y 变 i；foot 换肚子，变成 feet。',
 steps:['先看前后有没有“很多个”的线索：two、these、are、many。','再看单词的尾巴，决定加 s、es，还是 y 变 i。','最后想一想，它是不是不规则的词：foot → feet，child → children。'],
 gen(R){const [w,a,h,q,x,y]=R.p(NOUN);return R.i(0,2)?{q:`${q}（${w}）`,a,h,num:false}:{q:`${w} 的复数，哪一个写对了？`,a,h,num:false,options:[a,x,y]}}},
third:{subject:'英语',name:'漏 S 怪',topic:'主语是一个人，动词加 s',color:'#4fb286',ear:0,
 story:'平时做的事，如果主角<b class=in>只有一个</b>（不是 I，也不是 you），动词就要戴上 s 徽章。Everyone 看起来是一大群人，其实它在<b class=in>一个一个点名</b>，“每一个人”，所以算一个。Our classroom 是一间教室，也算一个。',
 chant:'he she it，一个人，动词后面 s 跟；everyone 点名一个个，也要加 s。',
 steps:['找主角：Everyone，每一个人，按一个算。','看时间：平时、经常，不是正在做。','给动词戴徽章：like → likes，look → looks。'],
 gen(R){const [v,s,t]=R.p(VERB),one=R.i(0,3)>0,w=R.p(one?ONE:MANY);return{q:`${w} ___ ${t}.（${v}）`,a:one?s:v,num:false,h:one?`${w} 按一个算，${v} → ${s}，${sRule(v,s)}`:`${w} 不止一个（或是我们），动词用原形 ${v}。`}}},
ing:{subject:'英语',name:'ing 变身怪',topic:'动词加 ing',color:'#8f7ee7',ear:3,
 story:'动词要穿上 ing 战甲才能变身。dance 的尾巴 e 太占地方，<b class=in>先把 e 摘掉</b>再穿，所以是 dancing。swim、run、put 太瘦，战甲会滑下来，要<b class=in>把最后一个字母复制一份</b>垫上：swimming、running、putting。',
 chant:'有 e 先摘 e，太瘦就双写，其他直接穿。',
 steps:['看到 good at、like、How about，后面的动词穿 ing。','看尾巴：dance 有不发音的 e，摘掉。','dance → danc → dancing。'],
 gen(R){const [v,g,t]=R.p(ING),e=t?' '+t:'',[q,w]=R.p([[`Yaoyao is good at ___${e}.`,'good at 后面用 ing。'],[`Haoran likes ___${e}.`,'like 表示喜欢做，后面用 ing。'],[`How about ___${e}?`,'How about 后面用 ing。'],[`Look! Mum is ___${e} now.`,'is 加 ing 表示正在做。']]);return{q:`${q}（${v}）`,a:g,h:`${w}${iRule(v,g)}`,num:false}}},
owner:{subject:'英语',name:'认错主人怪',topic:'我的、你的、我们的',color:'#e8b93b',ear:2,
 story:'每件装备上都有<b class=in>主人的名牌</b>。They are ___ (we) books. 句子开头的 They 说的是“这些书”，不是书的主人。主人写在括号里：<b class=in>we 我们</b>，名牌就是 our。别被开头的 They 骗走，写成 their。',
 chant:'主人藏在括号里，we 变 our 要牢记；they 才是 their。',
 steps:['先看括号：we，主人是“我们”。','再看空格后面：books 是名词，用能贴在名词前的名牌。','we → our。They are our books. 这些是我们的书。'],
 gen(R){const [p,a,z]=R.p(OWN),t=R.i(0,4),h=`括号里是 ${p}，主人的名牌是 ${a}（${z}）。`
  if(t<2)return{q:`— Whose ${t?'pictures':'books'} are these? — They are ___ ${t?'pictures':'books'}.（${p}）`,a,h:h+'They 指的是东西，不是主人。',num:false}
  if(t===4){const m=OWN.map(x=>x[2]);return{q:`They are ${a} umbrellas. 这些伞是谁的？`,a:z,h:`${a} 是${z}。They 指的是伞。`,num:false,options:[z,...R.mix(m.filter(x=>x!==z)).slice(0,2)]}}
  return{q:R.p([`This is ___ classroom.（${p}）`,`I can see ___ photo on the table.（${p}）`,`Look at ___ new design.（${p}）`,`Everyone likes ___ garden.（${p}）`]),a,h,num:false}}},
cap:{subject:'英语',name:'忘戴帽子怪',topic:'句子开头要大写',color:'#4aa8d8',ear:0,
 story:'每句话的第一个单词是<b class=in>队长</b>，必须戴帽子，也就是首字母大写。前一句用句号、问号或感叹号结束了，后面就是<b class=in>新的一队</b>。Look at the dog! 已经结束，所以 its 是新队长，要写 Its。',
 chant:'看见句号感叹号，新的队长戴帽帽。',
 steps:['看空格前面：是 !，上一句结束了。','空格是新句子的第一个词。','先变形 it → its，再戴帽子 Its。'],
 gen(R){const [q,p,a]=R.p(HEAD);if(R.i(0,1))return{q:`${q}（${p}）`,a,h:`先变形，再看位置。空格在句子开头，首字母要大写：${a}。`,num:false}
  const low=a.toLowerCase(),oth=R.p(HEAD.map(x=>x[2]).filter(x=>x.toLowerCase()!==low)).toLowerCase();return{q:`${q}（${p}）　选写法完全正确的`,a,h:`${a} 是句子的第一个词，要大写。`,num:false,options:[a,low,oth]}}},
twin:{subject:'英语',name:'双胞胎词怪',topic:'长得像、意思像的词',color:'#e2739f',ear:2,
 story:'place 和 please 像<b class=in>双胞胎</b>，前两个字母一样。记住 place 里藏着 <b class=in>ace（王牌）</b>，王牌要放在一个“地方”；please 里有 <b class=in>ease（轻松）</b>，有礼貌地说“请”，大家都轻松。还有一对：listen 是竖起耳朵去听，hear 是<b class=in>真的听到了</b>。',
 chant:'地方 place，请 please；listen 带 to，hear 不带；前面有 a，不加 s。',
 steps:['读完整句：公园是一个很好的“地方”，用 place。','看前面有 a，只有一个，不写 places。','听不到用 hear。I can’t hear that. 中间没有 to。'],gen:enPick(TWIN)},
clue:{subject:'英语',name:'藏线索怪',topic:'选词填空看前后',color:'#7a9e3f',ear:1,
 story:'选词填空像<b class=in>给机关找零件</b>，形状对了才卡得进去。Mrs Panda ___, “No, it isn’t.” 前面是人，后面是她说的话，缺一个<b class=in>动作</b>：answers。His things are ___. are 后面要一个<b class=in>状态</b>：missing，不见了。两块零件放反，读一遍就会觉得卡。',
 chant:'前看一眼，后看一眼；缺动作还是缺状态，放好再读一遍。',
 steps:['第 7 空：人 + ___ + 说的话，要动作 answers（回答）。','第 8 空：things are + ___，要状态 missing（不见了）。','全部填完，把整段读一遍，读不通就换。'],gen:enPick(CLUE)}
})
Object.assign(TOY,{
plural:pickToy([['box','box → box<em>es</em>','x 结尾，加 es。'],['duty','dut<em>y</em> → dut<em>ies</em>','辅音加 y，y 变 i 加 es。'],['foot','f<em>oo</em>t → f<em>ee</em>t','不加尾巴，换肚子。'],['boy','boy → boy<em>s</em>','y 前面是元音 o，y 不变。']]),
third:pickToy([['Everyone','Everyone like<em>s</em> them.','每一个人，按一个算。'],['Our classroom','Our classroom look<em>s</em> beautiful.','一间教室，是一个。'],['The students','The students like them.','学生们，不止一个，不加 s。'],['I','I like them.','I 和 you 不戴 s 徽章。']]),
ing:pickToy([['dance','danc<em>e</em> → danc<em>ing</em>','摘掉 e，再穿 ing。'],['swim','swim → swim<em>m</em>ing','太瘦，双写 m。'],['put','put → put<em>t</em>ing','太瘦，双写 t。'],['play','play → play<em>ing</em>','直接穿。']]),
owner:pickToy(OWN.map(([p,a,z])=>[p,`They are <em>${a}</em> books.`,`主人是 ${p}，这些是${z}书。`])),
cap:pickToy([['句子开头','Look at the dog! <em>I</em>ts eyes are big.','感叹号后面是新句子，戴帽子。'],['句子中间','The dog is washing <em>i</em>ts face.','在句子中间，不戴帽子。']]),
twin:pickToy([['place','a good <em>place</em>','一个好地方，里面藏着 ace。'],['please','Help me, <em>please</em>!','请帮帮我，里面藏着 ease。'],['listen','<em>Listen</em> to the bird!','竖起耳朵去听，后面有 to。'],['hear','I can’t <em>hear</em> that.','听没听到，不加 to。']]),
clue:pickToy([['第 7 空','Mrs Panda <em>answers</em>, “No, it isn’t.”','人 + 动作 + 说的话。'],['第 8 空','His things are <em>missing</em>.','东西 + are + 状态。'],['放反了','Mrs Panda <em>missing</em>, “No, it isn’t.”','熊猫太太“不见了，不是的”？读不通，快换回来。']])
})

// 原卷错题重做
const quizE1=split(`This is Xinxin’s home ___ list.（duty，按老师订正）|duties|辅音加 y，去 y 变 i 加 es。
Whose ___ are these? They are his.（pencil box）|pencil boxes|box 以 x 结尾，加 es。
He has two big ___.（foot）|feet|不规则变化，oo 变 ee。
These are all great jobs. Everyone ___ them.（like）|likes|everyone 按一个算，加 s。
— Whose books are these? — They are ___ books.（we）|our|主人是 we，用 our。
Look at the dog! ___ eyes are big.（it）|Its|句子开头，首字母大写。
Our classroom ___ beautiful now.（look）|looks|一间教室，动词加 s。
Yaoyao is good at running and ___.（dance）|dancing|去掉 e，再加 ing。
— Listen! The bird is singing. — Sorry, I can’t ___ that.|hear|表示听到，用 hear。
A tidy space, a happy ___.|place|a 后面用单数 place。
The Yellowstone National Park is a good ___ to see wild animals.|place|a good place to do，做……的好地方。
“Is this your sun cap?” Mrs Panda ___, “No, it isn’t.”|answers|后面是说的话，缺动作“回答”。|missing|yours
Monkey finds his things are ___. He runs back.|missing|are 后面缺状态“不见了”。|answers|going`).map(([q,a,h,...o],i)=>({q,a,h,options:o.length?rng('e1'+i).mix([a,...o]):undefined,id:'eng1230-'+i,k:'专项一 · 原题重做',pool:'en'}))
all.push(...quizE1)

PAPERS.unshift({id:'2026-1230-eng',date:'2026-12-30',subject:'英语',title:'期末复习专项一（四页）',
 sum:'看图写单词 26 个全对，选词补全对话 40 空对了 38 空。丢分集中在词形变化。D 篇第 7、8 空填反了，还没订正，先打这只。<br><button class=go onclick="start(quizE1)">原题重做 13 空</button>',
 weak:[
 {s:'clue',no:'D 篇第 7、8 空',tag:'还没订正',hot:1,mine:'7 missing，8 answers',right:'7 answers，8 missing',why:'两个词放反了。填完没有把句子再读一遍。'},
 {s:'plural',no:'词形第 1、3、4 题',tag:'已订正',hot:1,mine:'duty，pencil boxs，foots',right:'duties，pencil boxes，feet',why:'三种复数规则各错了一次，说明规则还没有分清。'},
 {s:'third',no:'词形第 5、13 题',tag:'已订正',hot:1,mine:'Everyone like，classroom look',right:'Everyone likes，classroom looks',why:'把 everyone 当成了很多人，也没注意 classroom 是一个。'},
 {s:'twin',no:'句意第 5、6、8 题',tag:'已订正',hot:1,mine:'please，places；hear 改过',right:'place，place，hear',why:'place 和 please 弄混了，后来又没看到前面的 a。'},
 {s:'ing',no:'词形第 17 题',tag:'已订正',mine:'danceing',right:'dancing',why:'忘了先摘掉 e。'},
 {s:'owner',no:'词形第 6 题',tag:'已订正',mine:'their',right:'our',why:'被开头的 They 骗了，主人其实是括号里的 we。'},
 {s:'cap',no:'词形第 9 题',tag:'已订正',mine:'its',right:'Its',why:'词变对了，忘了句子开头要大写。'}],
 watch:[{no:'C 篇第 6、9 空',text:'Both 和 Sometimes 先填反，自己改对了。Both 是“两个都”，Sometimes 是“有时候”。'},{no:'D 篇第 2 空',text:'划掉后改成了 children，最后对了。'},{no:'词形第 16、19 题',text:'tries、playing、swimming 都是涂改后写对的，再练几次就稳了。'},{no:'看图写 their',text:'先写成 ther，自己补上了 i。their 里有 he，也有 i。'}],
 notes:[['名词变复数','一般加 s：jobs，places<br>s、x、sh、ch 结尾加 es：boxes，dishes<br>辅音加 y，去 y 变 i 加 es：duties，stories<br>不规则：foot → feet，child → children，woman → women'],
 ['动词三单','he、she、it、一个人、everyone 作主语，说平时的事，动词加 s：cleans，writes，looks<br>辅音加 y，去 y 变 i 加 es：tidies，tries<br>同一个主语做两件事：likes reading and knows a lot'],
 ['动词加 ing','直接加：playing，reading<br>去 e 加：dancing，making<br>双写加：running，putting，swimming<br>用在 be good at、like、How about、stop 后面'],
 ['比较级','短词加 er：taller，shorter，longer<br>长词前加 more：more popular，more active，more careful<br>看到 than 就想比较级'],
 ['谁的','I → my，you → your，he → his，she → her，it → its，we → our，they → their<br>后面有名词用 your，后面没有名词用 yours'],
 ['课文里的好搭配','be famous for 因……而著名<br>have a try 试一试<br>take care of 照顾<br>both my parents 我的爸爸妈妈都<br>Then 然后，接着讲；But 但是，意思转弯']],
 strong:[['单词拼写稳','职业、地点、房间、性格，26 个全对','看图写单词'],['课文很熟','A、B、C 三篇 30 空全对','补全对话'],['比较级','er 和 more 都用对了','词形第 22 至 25 题'],['三单基础','cleans、writes、makes、drives、tidies','词形第 1、2、11、12、15 题'],['双写加 ing','running、putting','词形第 17、18 题'],['句意理解','hard、writer、people、kind、sea','句意第 1、2、3、9、10 题']]})
