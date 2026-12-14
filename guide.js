window.openRanchGuide=function(){
 const L=window.LM,N=L.STN;
 const img=(x)=>`<img src="assets/${x.includes('/')?x+'.png':x+'.webp'}" alt="">`;
 const table=(heads,rows)=>`<table><thead><tr>${heads.split('|').map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((v,i)=>i?`<td>${v}</td>`:`<th scope="row">${v}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
 const group=(title,body)=>`<section><h3>${title}</h3>${body}</section>`;
 const note=t=>`<p class="tip">${t}</p>`;
 const flow=items=>`<div class="steps">${items.map(([icon,title,t])=>`<div>${img(icon)}<strong>${title}</strong>${t}</div>`).join('')}</div>`;
 const formula=t=>`<p class="math">${t}</p>`;
 const topics=[
 ['slime','はじめの一歩','相棒を生み出して、大会を目指そう。',`
 <div class="cover"><strong>牧場へようこそ！</strong><span>最初の目標は<br>第16週の進化だよ。</span></div>
 ${flow([['slime','① 誕生','ことばを選ぶ'],['commands/train','② 育成','得意を伸ばす'],['home-cup','③ 大会','相棒を登録']])}
 ${group('はじめての育成',`<ol><li>ホームから育成を始め、好きな<b>誕生ワード</b>を入力。友だちと大会に出るなら、先に<b>大会の合言葉</b>をそろえよう。</li><li>相棒に名前をつけて「この子に決める」。月初のエサを選んだら、まずは伸ばしたい能力のトレーニングを選ぼう。</li><li>元気が減ったらお休み。修行で技を増やし、練習試合で得意な距離を確認しよう。</li><li>寿命が尽きると育成終了。ボックスの相棒を大会に登録して試合を見守ろう。</li></ol>`)}
 ${note('迷ったら「重り引き」と「丸太受け」を交互に。ちからとまもりの伸びが他の組より大きければ、剛に進みやすくなるよ。')}
 <a href="assets/rakimon-lp.jpg" target="_blank" rel="noopener">紹介ポスターを見る ↗</a>`],
 ['commands/life','週の流れと元気','元気と寿命は別もの。休むタイミングを覚えよう。',`
 ${flow([['commands/train','行動','元気を消費'],['commands/life','週末','寿命を判定'],['commands/rest','自然回復','元気 ＋3']])}
 ${note('育成は約15分が目安。結果が出たらそのまま次の行動を選べるよ。トレーニングは同じタブで続けられる。元気が40以下になるとメインに戻るので、お休みを活用しよう。')}
 ${group('行動にかかる時間と元気',table('行動|週数|元気|効果',[['通常トレーニング',1,'−9','1能力に集中。消費が少ない'],['ハード',1,'−22','2能力が上がり、1能力が下がる'],['お休み',1,'＋45','調子が1段階アップ'],['練習試合',1,'−24','今週の対象能力が勝利で各＋16、敗北で各＋4'],['修行',4,'−24','2能力と技の習得チャンス']])+'<p>性格や天候による補正前の値。自然回復は別に毎週つくよ。元気は0〜100で、内部の疲労は「100 − 元気」。</p>')}
 ${group('寿命とケガの境目',`<div class="zones"><span>0〜30<br>危険</span><span>31〜49<br>注意</span><span>50〜100<br>通常</span></div><p>毎週、寿命が1週減る。行動後の元気が30以下ならさらに1週、ケガ中もさらに1週減る。両方重なると合計3週。寿命が0以下になると進化の判定前に育成が終わる。</p>
 <p>ケガの残り期間を1週減らし、ケガがなく元気が30以下なら、<b>18 ＋（30 − 元気）％</b>で2週間のケガ。治るまで選べるのはお休みだけ。その後、元気が3回復する。</p>`)}
 ${note('例　元気38で通常トレーニング → 29で寿命が2週減り、ケガ率19％ → 自然回復で32。行動前の数値だけで判断しないのがコツ。')}`],
 ['panels/heart','能力とランク','６つの能力で、戦い方と進化先が変わる。',`
 <div class="attributes">${N.map((n,i)=>`<div>${img('panels/'+['heart','glove','magic','aim','dash','shield'][i])}<b>${n}</b>${['最大HPを増やす。長く戦うための土台。','ちから技の攻撃値の75％、かしこさ技の25％を担当。','かしこさ技の攻撃値の75％、ちから技の25％を担当。','相手のすばやさを12上回るごとに命中率が1ポイント上がる。','回避・ガッツ回復・攻撃後の待ち時間に影響。','直撃ダメージを抑え、最大HPも少し増やす。'][i]}</div>`).join('')}</div>
 ${formula('最大HP ＝ 120 ＋ たいりょく × 0.6 ＋ まもり × 0.2')}
 たいりょく200・まもり100なら、バトル開始時はHP260。育成中の元気はHPに影響しない。
 ${group('評価の早見表','<p>各能力は0〜999。総合評価は6つの合計で決まり、技の数や勝利数は足さない。表の数値以上でそのランクに到達。</p>'+table('ランク|各能力|総合評価',L.grades.map((g,i)=>[g,L.statLimits[i],L.totalLimits[i]]).reverse()))}
 ${note('能力のランクは今の強さ。★はこれからの伸びやすさ。★が少なくても鍛えればSSに届くよ。')}`],
 ['commands/train','トレーニングと覚醒','元気と性格を変えて、次の１回の確率を見てみよう。',`
 <section class="odds"><h3>成功率シミュレーター</h3><label>性格 <select id="nature">${L.PE.map((p,i)=>`<option value="${i}">${p.n}</option>`).join('')}</select></label>
 <label>元気 <output id="energy"></output><input type="range" min="0" max="100" value="80"></label>
 <label><input type="checkbox" id="chain"> 覚醒ラッシュ中</label> <label><input type="checkbox" id="dream"> いい夢あり</label>
 <div class="oddsMeter"></div><div class="key" aria-live="polite"></div></section>
 ${group('どの順番で抽選する？','<p>まず10％で虹の覚醒ラッシュに突入。次のトレーニングは60％で継続し、外れると通常判定に戻る。途中で休んでも継続抽選は次のトレーニングまで持ち越し。</p><p>通常判定は大成功12％、失敗17％を基準に性格で補正。元気が50未満なら失敗の確率に（50 − 元気）÷ 140 × 100 ポイントを加算。残りが成功。「いい夢」があると通常判定は必ず大成功。上のグラフはラッシュも含めた最終確率だよ。</p>')}
 ${group('伸び幅の計算',formula('上昇値 ＝ 基礎値 × ★適性 × 能力ごとの矢印補正 × 成長期 × 性格 × 調子 × 結果倍率')+'<p>通常の基礎値は9以上13未満。ハードは主が14以上20未満、副が7以上11未満で、下がる能力は倍率に関係なく4〜7減少。最後に能力値を四捨五入。</p>'+table('メニュー|主↑|副↑|低下↓',L.TR.map(t=>[t.n,N[t.m],N[t.s]||'—',N[t.x]||'—'])))}
 ${note('基礎値10、★2で1倍、ほかの補正がすべて1倍なら、失敗で＋5、成功で＋10、大成功で＋15、覚醒で＋18。失敗すると調子も1段階下がる。')}`],
 ['panels/bloom','性格・適性・成長期','同じメニューでも、相棒と時期によって伸び方は変わるよ。',`
 ${group('★と矢印の読み方','<p>★は種族と進化で決まる適性。別に、個体ごとに伸びやすい能力が1つ（↑ ×1.1）、伸びにくい能力が1つ（↓ ×0.9）ある。両方の倍率を掛け合わせよう。</p>'+table('適性|★の数|倍率',Object.entries(L.GR).map(([g,v],i)=>[g,5-i,'×'+v])))}
 ${group('調子は5段階',table('調子|成長倍率',L.COND.map(x=>[x.n,'×'+x.mul])))}
 ${group('成長タイプ別の伸び','<p>誕生時に3タイプから決定。色の濃い時期ほど伸ばしやすい。修行では出発週の2週後を使う。</p>'+L.PEAK.map((n,i)=>`<b>${n}</b><div class="period">${[[1,7,25,37],[1,9,35],[1,15,33]][i].map((w,j,a)=>`<span style="background:rgba(26,189,156,${(L.growth(i,w)-.6)*.75})">${w}〜${a[j+1]?a[j+1]-1:''}週<br>×${L.growth(i,w)}</span>`).join('')}</div>`).join(''))}
 ${group('性格による違い',table('性格|効果',L.PE.map((p,i)=>[p.n,['失敗 −7ポイント','大成功 ＋8ポイント、失敗 ＋5ポイント、会心 ＋4ポイント','行動の元気消費 ×0.72、初期寿命 ＋4週、成長 ×0.92','成長 ×1.08、失敗で調子 −2段階、ガッツ回復 ×1.1','お休みで調子 ＋2段階','相手の命中率 −6ポイント','大成功 ＋14ポイント、失敗 ＋10ポイント'][i]])))}`],
 ['commands/rest','エサとイベント','月初の選択と、行動のあとに起きる出来事。',`
 ${group('エサは月に1回','<p>1か月は4週。月が替わると7種類から重複なしで3つが並ぶ。1つ選んでも週は進まない。</p>'+table('エサ|効果',L.FD.map((f,i)=>[f.n,['変化なし','調子 ＋1、寿命 −1週','元気 ＋10、寿命 ＋1週','寿命 ＋3週、調子 −1','元気 ＋25、寿命 −2週','調子 ＋1、元気 −5','50％で全能力 ＋5、30％で変化なし、20％で寿命 −3週'][i]])))}
 ${group('ランダムイベント','<p>週末処理と進化のあと、寿命が残っていれば1行動につき15％で発生。4週の修行も抽選は1回。表の割合はイベントが起きたときの内訳だよ。</p>'+table('イベント|割合|効果',L.EV.map((e,i)=>[e.n,e.w+'/'+L.EV.reduce((s,x)=>s+x.w,0),['ランダムな1能力 ＋10','調子 ＋1','元気 −15、寿命 −1週、調子 −1','未習得の種族技を1つ習得。全部あれば全能力 ＋3','全能力 ＋4','元気 −5、調子 ＋1','次の通常判定で大成功','調子 −1、次のトレーニングの元気消費 ×1.35','すばやさ ＋3、調子 ＋1'][i]])))}`],
 ['commands/travel','進化と分岐','進化の決め手は、今の能力値よりも「どれだけ伸びたか」。',`
 ${flow([['slime','誕生','初期の姿'],['panels/bloom','16週終了','3通りの進化'],['panels/journal','32週終了','9通りの最終形']])}
 ${group('２つの能力の伸びを足す',`<p>誕生時、または前回の進化ボーナスを受け取った直後から、各能力がどれだけ増減したかを計算する。マイナスも反映されるよ。</p>
 ${L.BR.map((b,i)=>`<div class="branch"><strong style="background:${b.c}">${b.n}</strong><div>${b.d}<span style="width:${[100,96,45][i]}%;background:${b.c}"></span></div>＋${[100,96,45][i]}</div>`).join('')}
 ${note('例　最大の剛＋100と差が5以内の知＋96が候補。2つから等確率で決まる。知が＋94なら差は6なので、剛に確定！')}`)}
 ${group('進化でもらえるもの',table('タイミング|選ばれた2能力|習得技（剛・知・速の順）',L.EVW.map((w,i)=>[(w-1)+'週終了','各＋'+[12,20][i],L.EVT.slice(3*i,3*i+3).map(t=>t[0]).join('／')]))+'<p>進化ごとに対応する2能力の適性が★1つ分上昇（最大★5）。寿命も3週延び、元気が20回復。2回目に前と違う系統を選ぶと、さらに全能力が10ずつ上がる。</p>')}
 ${note('修行中に進化の週をまたぐと、帰ってから分岐を判定するよ。帰るまで寿命が残るように注意！')}`],
 ['panels/magic','修行と技の習得','初期技2つ、修行技4つ、進化技2つ、条件付きの固有技3つで最大11種類。',`
 ${group('修行で技を増やす','<p>寿命4週以上・元気41以上でケガがなければ出発できる。4週で下の2能力が基礎値21以上33未満ずつ伸びる。成長補正はトレーニングと同様で、成功や覚醒の倍率はつかない。</p>'+table('行き先|伸びる能力',L.PL.slice(1).map(p=>[p.n,p.d]))+'<p>その場所で覚えられる未習得技があれば80％で1つ習得。候補がなければ2能力にさらに＋4ずつ。通常の週末判定に加え、出発時の疲労で「8 ＋ 疲労 ÷ 4」％のケガ抽選もある。</p>')}
 ${group('プルンの固有技を例に',table('技名|同時に満たす条件',L.styles[0].skills.map(s=>[s.move[0],L.skillProgress({st:[0,0,0,0,0,0],ev:[],wins:0},s.need).map(x=>x.label+' '+x.target).join(' ＋ ')]))+'<p>進化の数は初期が0、最終形が2。エサや行動のあとに条件を確認する。練習試合の勝利も習得のきっかけになるよ。</p>')}
 ${group('技の読み方','<p>距離は使える間合い、威力はダメージの基準、命中は補正前の確率、消費は必要なガッツ。追加効果も見比べよう。</p>'+table('効果|しくみ',Object.values(L.effects)))}`],
 ['commands/spar','バトルの流れ','オートバトルは60秒。相手のHPを先に0にした方が勝ち。',`
 <div class="duel">${img('slime')}<b>VS</b>${img('wolf')}</div>
 <div class="period"><span>近距離<br>補正 0</span><span class="mid">中距離で開始<br>命中 −6</span><span>遠距離<br>命中 −12</span></div>
 ${group('行動の選び方',`<ol><li>ガッツは30でスタートして最大99。0.1秒ごとに回復し、行動順をランダムに決める。初動は0.5〜1.3秒後。</li><li>今の間合いで使えてガッツが足りる技を探す。もっと威力の高い技にガッツが足りないときは30％で0.4秒待つ。</li><li>候補ごとに「威力 × 基本命中率 × 0.6〜1.4の乱数」を重みとして抽選。外れてもガッツは消費する。</li><li>技が使えなければガッツを待つか、「威力 × 基本命中率」が最大の技の距離へ1段階移動。近づくと0.35〜0.7秒、離れると1.1〜1.7秒かかる。</li></ol>`)}
 ${group('時間切れの判定','残りHPの割合が高い方が勝ち。差が0.5ポイント未満ならコイントス。'+note('HPが90／150なら60％。相手が100／200なら50％なので、残りHPの数値が小さくても勝てるよ。'))}
 ${group('練習試合の相手と報酬','相手の総合値の目安は自分の85〜110％で、進化回数は同じ。試合前に表示された2つの能力が、勝てば各＋16、負けても各＋4。適性や調子に左右されず、苦手な能力も伸ばせる。勝敗にかかわらず元気の消費は同じ。対象は毎週抽選され、同じ週にメニューを開き直しても変わらない。上限999の能力は対象から外れ、残りが1つならその能力だけが伸びる。')}`],
 ['panels/aim','命中とダメージ','技の数字に、相手の能力と攻撃直前のガッツが加わる。',`
 ${group('命中率（％）',formula('基本命中 − 距離補正 ＋（自分のめいちゅう − 相手のすばやさ）÷ 12 ＋（ガッツ − 40）÷ 12 − 相手の回避補正 ＋ 精密補正')+'近・中・遠の距離補正は0・6・12。相手がおくびょうなら6を引き、精密なら12を足す。最後に12〜96％に収める。'+note('基本命中80の中距離技、めいちゅう220、相手のすばやさ160、ガッツ64。特殊な補正がなければ 80 − 6 ＋ 5 ＋ 2 ＝ 81％。'))}
 ${group('直撃ダメージ',formula('攻撃値 ＝ 主能力 × 0.75 ＋ もう一方 × 0.25')+'ちから技はちからが主、かしこさ技はかしこさが主。相手のまもりは貫通なら60％だけ使う。'+formula('威力 ×（0.45 ＋ 攻撃値 ÷（まもり × 0.6 ＋ 120））× 乱数 ×（0.85 ＋ ガッツ ÷ 330）× 0.42 × 種族の威力倍率 × 各種補正')+'乱数は0.7〜1.3。会心は通常10％で1.5倍。ガード中の相手には0.7倍、ガッツ50以上の強打は1.25倍。四捨五入して最低1ダメージ。'+note('直撃で倒れるときは7％で一度だけHP1で踏みとどまる。毒はこの判定を通らない。復活の特性がある場合は一度だけ最大HPの20％で復帰し、毒も解除。'))}
 ${group('すばやさとガッツ',formula('毎秒の回復 ＝ 種族の回復値 × 性格補正 ×［1 ＋（すばやさ − 170）× 0.0005］')+'角括弧の下限は0.7。ねっけつは性格補正1.1。'+formula('攻撃後の待ち時間 ＝ 0.9〜1.8秒 ×［1 −（すばやさ − 170）× 0.0004］')+'角括弧の下限は0.6。速攻が当たるとさらに0.65倍。')}`],
 ['panels/journal','誕生・図鑑・契約','ことばの組み合わせを変えて、新しい相棒に出会おう。',`
 ${group('ことばで決まること','誕生ワードと大会の合言葉を組み合わせて抽選。英字の大小、前後の空白、全角と半角の英数字は区別しない。抽選対象が同じなら同じ組み合わせで種族や性格も再現できる。'+formula('初期能力 ＝ 種族の基礎値 × 0.86〜1.14 → 四捨五入 → 契約倍率を掛けて四捨五入')+'初期寿命は種族の基準から−4〜＋4週。のんびりならさらに4週長くなる。')}
 ${group('シルエットの開き方',table('種類|図鑑に姿が出るとき',[['通常・レア','「この子に決める」で育成を開始'],['契約獣','図鑑のヒントに沿って契約条件を達成'],['進化形','実際にその形に進化']])+`<p>全${L.SP.length}種、それぞれ初期1＋第2形態3＋最終形態9で計${L.SP.length*13}の姿。解放前の姿は自分で見つけよう。</p>`)}
 ${group('初回確定召喚','契約を結ぶと、その種族を1回確定で選べる。「この子に決める」までは生み直しても権利は残るよ。育成を始めたあとは通常種1体分と同じ重みで抽選に加わる。レア枠のキラドラは契約獣が増えても3／103（約2.9％）のまま。')}`],
 ['home-cup','ボックスと大会','育成を終えた相棒を持ち寄って、トーナメントに挑戦。',`
 ${flow([['home-box','ボックス','相棒を選ぶ'],['home-flag','エントリー','受付中に登録'],['home-cup','本番','優勝を目指す']])}
 ${group('３つのことばを使い分けよう',table('用語|役割',[['大会の合言葉','育成前に主催者と合わせる。指定がある大会では違う合言葉の子は登録できない。'],['大会番号','受付中の大会を探す5文字。参加リンクからも入れる。'],['大会用コード','MON- で始まる相棒のデータ。直接登録するときに主催者へ渡す。']]))}
 ${group('参加する人','「大会に参加する」から大会番号を入力。受付中にボックスから相棒を選んで登録し、参加一覧を確認しよう。同じ個体の重複登録はできない。')}
 ${group('主催する人','「大会を開催する」から受付を開始し、大会番号を伝える。人数が足りないときはCPUも追加できる。2体以上で開始すると、組み合わせをシャッフルして空いた枠は不戦勝になる。'+note('例　5体なら8枠のうち、初戦を戦うのは2体。残り3体は不戦勝で準決勝へ。4体以上の大会では決勝の前に3位決定戦もある。'))}`]
 ];
 const d=document.createElement('dialog');
 d.id='ranchBook';d.setAttribute('aria-label','遊び方ガイド');
 d.innerHTML=`<header>${img('panels/journal')}遊び方ガイド<button autofocus>閉じる ×</button></header>
 <div class="layout"><aside><input type="search" placeholder="用語を検索　例：ガッツ" aria-label="ガイド内を検索"><nav aria-label="ガイド目次"></nav></aside><article tabindex="-1"></article></div>`;
 document.body.append(d);
 const $=q=>d.querySelector(q),a=$('article'),search=$('input'),nav=$('nav');
 const words=topics.map(t=>{let x=document.createElement('template');x.innerHTML=t.slice(1).join(' ');return L.norm(x.content.textContent)});
 const link=(i)=>`<button data-page="${i}">${img(topics[i][0])}${topics[i][1]}</button>`;
 nav.innerHTML=topics.map((_,i)=>link(i)).join('');
 function odds(){
  const value=+a.querySelector('[type=range]').value;
  $('#energy').value=value;
  const {rush,great,fail}=L.trainOdds({p:+$('#nature').value,fat:100-value,rushChain:$('#chain').checked,dream:$('#dream').checked});
  const parts=[Math.max(0,1-rush-great-fail),fail,great,rush];
  $('.oddsMeter').innerHTML=parts.map(v=>`<i style="width:${100*v}%"></i>`).join('');
  $('.key').innerHTML=parts.map((v,i)=>`<span><i></i>${['成功 ×1','失敗 ×0.5','大成功 ×1.5','覚醒 ×1.8'][i]}<b>${(v*100).toFixed(1)}%</b></span>`).join('');
 }
 let current=0;
 function show(i){
  current=i;
  const [icon,title,desc,body]=topics[i];
  nav.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-current',j===i?'page':'false'));
  a.innerHTML=`<div class="headline">${img(icon)}<div><small>牧場ガイド　${String(i+1).padStart(2,'0')} / ${topics.length}</small><h2>${title}</h2></div></div><p>${desc}</p>${body}<footer><button data-page="${i?i-1:topics.length-1}">‹ 前へ</button><button data-page="${(i+1)%topics.length}">${topics[(i+1)%topics.length][1]}　›</button></footer>`;
  if($('#nature'))odds();
  a.scrollTop=0;
  const b=nav.children[i];nav.scrollLeft=b.offsetLeft-nav.offsetLeft-8;
 }
 d.onclick=e=>{
  const b=e.target.closest('[data-page]');
  if(b){search.value='';show(+b.dataset.page);a.focus({preventScroll:true})}
 };
 a.oninput=odds;
 search.oninput=()=>{
  const q=L.norm(search.value);if(!q)return show(current);
  const hits=words.map((w,i)=>w.includes(q)?link(i):'').join('');
  a.innerHTML='<h2>検索結果</h2><div class="hits">'+(hits||'該当する章がありません。短い言葉で試してね。')+'</div>';a.scrollTop=0;
 };
 $('header button').onclick=()=>d.close();
 d.onclose=()=>d.remove();
 d.showModal();show(0);
};

