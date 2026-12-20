import {validate,shuffle,result,submission} from './lesson.js'
import {world} from './world.js'
import {clean,editor} from './settings.js'
const $=id=>document.getElementById(id),query=new URLSearchParams(location.search)
const id=query.get('industry')||'automobile'
const read=async url=>{const res=await fetch(url,{cache:'no-cache'});if(!res.ok)throw Error(url);return res.json()}
async function start(){
 if(!/^[a-z0-9_-]+$/.test(id))throw Error(id)
 const [data,config]=await Promise.all([read('data/'+id+'.json'),read('config/appearance.json')])
 validate(data)
 const s=clean(config),overlay=$('overlay'),game=$('game')
 const escape=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const words=Object.keys(data.ruby||{}).filter(k=>/^[一-龯々]+$/.test(k)).sort((a,b)=>b.length-a.length)
 const pattern=words.length?new RegExp(words.join('|'),'g'):null
 const ruby=t=>pattern?escape(t).replace(pattern,k=>'<ruby>'+k+'<rt>'+escape(data.ruby[k])+'</rt></ruby>'):escape(t)
 $('title').textContent=data.title;document.title=data.title+'｜はたらく町'
 const pins=data.missions.map((m,i)=>{
  const p=document.createElement('button');p.className='pin';p.style.setProperty('--accent',m.color)
  p.innerHTML='<b>!</b>'+ruby(m.label);p.onclick=()=>tap(i);$('pins').append(p);return p
 })
 const town=world(data,s,pins,tap)
 $('hint').innerHTML='<svg width="29" height="30" viewBox="0 0 32 32" fill="white" stroke="#264659" stroke-width="2" stroke-linejoin="round"><path d="M12 18V6a3 3 0 0 1 6 0v8q3-3 5 1 4-1 5 3v5l-4 7H13L4 19q0-5 5-3z"/><path d="M6 4l3 3M15 0v2M23 6l3-3"/></svg>話を聞きたい人をタップしよう！'
 $('progress').innerHTML='お仕事　0 / 3 <i></i><i></i><i></i>'
 $('audio').innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><path d="M3 9h4l6-5v16l-6-5H3Z M16 9l6 6m0-6-6 6"/></svg>'
 function style(){
  for(const k of ['font','pad','button','ruby','line','fade'])game.style.setProperty('--'+k,s[k]+(k==='fade'?'s':k==='ruby'?'em':k==='line'?'':'px'))
 }
 style()
 if(query.get('edit')==='1')editor(s,()=>{style();town.rebuild()})
 let locked=false,answers=[],ctx
 const mute=$('audio'),off=mute.innerHTML
 function beep(){
  if(!ctx)return
  const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
  o.frequency.value=s.tone;g.gain.value=s.volume;g.gain.exponentialRampToValueAtTime(.0001,t+s.duration)
  o.connect(g).connect(ctx.destination);o.start();o.stop(t+s.duration)
 }
 mute.onclick=()=>{
  if(ctx){ctx.close();ctx=null;mute.innerHTML=off}
  else{ctx=new AudioContext();mute.innerHTML=off.replace('M16 9l6 6m0-6-6 6','M16 8q4 4 0 8M19 5q7 7 0 14');beep()}
  mute.setAttribute('aria-label',ctx?'音を切る':'音を入れる')
 }
 const hint=$('hint').innerHTML
 function progress(){
  $('progress').innerHTML='お仕事　'+answers.length+' / 3 '+pins.map((_,j)=>'<i class="'+(j<answers.length?'done':'')+'"></i>').join('')
 }
 let lastTap=0
 function button(parent,label,cls,fn){
  const b=document.createElement('button');b.className=cls;b.innerHTML=label
  b.onclick=()=>{const now=performance.now();if(now-lastTap<240)return;lastTap=now;beep();fn(b)}
  parent.append(b)
 }
 function show(html,cls=''){
  overlay.hidden=false;overlay.className=cls;overlay.innerHTML='<article>'+html+'</article>'
  return overlay.firstElementChild
 }
 function tap(i){
  if(locked||pins[i].disabled)return
  locked=true;beep();$('pins').hidden=true
  const m=data.missions[i]
  $('hint').innerHTML=ruby(m.worker)+'のところへ…'
  overlay.style.setProperty('--theme',m.color)
  const badge='<div class="badge"><b>●</b> '+ruby(m.worker)+'</div>'
  town.walk(i,()=>{
   $('hint').hidden=true
   const card=show(badge+'<h2>こんなことでこまっているよ</h2><p>'+ruby(m.scene)+'</p>',i===2?'left':'right')
   button(card,'工夫を考える　→','next',choose)
  })
  function choose(){
   const card=show(badge+'<h2>あなたなら、どうする？</h2><div class="note">'+ruby(m.scene)+'</div>')
   m.choices.forEach((c,j)=>button(card,'<b>'+['A','B','C'][j]+'</b><span>'+ruby(c.action)+'</span>','answer',()=>why(c)))
  }
  function why(c){
   const card=show(badge+'<h2>この工夫に一番合う理由は？</h2><div class="note">選んだ工夫　'+ruby(c.action)+'</div>')
   shuffle(c.reasons).forEach((r,j)=>button(card,'<b>'+(j+1)+'</b><span>'+ruby(r.text)+'</span>','answer',()=>judge(c,r)))
   button(card,'← 工夫を選び直す','back',choose)
  }
  function judge(c,r){
   const a=result(m,c,r);answers.push(a);progress()
   const card=show(badge+'<h2>'+(a.match?'一番ぴったり！':'もう少し考えてみよう')+'</h2><div class="note">'+ruby(c.action)+'<br>選んだ理由　'+ruby(r.text)+'</div><p>'+ruby(r.feedback)+'</p>'+(a.match?'':'<div class="note">一番合う理由<br>'+ruby(a.best)+'</div>')+'<p>'+ruby(m.end)+'</p>')
   button(card,answers.length<3?'町にもどる　→':'まとめを見る　→','next',()=>{
    pins[i].disabled=true;pins[i].classList.add('finished');pins[i].querySelector('b').textContent='✓'
    town.release()
    if(answers.length===3)summary()
    else resume()
   })
  }
 }
 function resume(){
  overlay.hidden=true;overlay.replaceChildren();$('hint').innerHTML=hint;$('hint').hidden=false;$('pins').hidden=false;locked=false
 }
 function summary(){
  const text=submission(data.title,answers)
  const card=show('<h2>今日の仕事をふり返ろう</h2>'+answers.map((a,i)=>'<div class="record"><strong>'+(i+1)+'　'+ruby(a.title)+'</strong><em>'+a.verdict+'</em><br>工夫　'+ruby(a.action)+'<br>理由　'+ruby(a.reason)+(a.match?'':'<br>一番合う理由　'+ruby(a.best))+'</div>').join('')+'<div id="status" role="status">コピーして、ロイロノートや Teams にはろう。</div>','summary')
  button(card,'まとめをコピーする','next',async b=>{
   try{await navigator.clipboard.writeText(text);if(b.isConnected)$('status').textContent='コピーできました。提出先にはり付けよう。'}
   catch{
    if(!b.isConnected)return
    $('status').innerHTML='下の文を長くおして、すべて選んでコピーしよう。<textarea readonly rows="5" aria-label="提出する文"></textarea>'
    const t=card.querySelector('textarea');t.value=text;t.focus();t.select();t.setSelectionRange(0,text.length)
   }
  })
  button(card,'もう一度あそぶ','back',()=>{
   const confirm=show('<h2>今のまとめを消して、はじめからあそぶ？</h2>')
   button(confirm,'まとめにもどる','answer',summary)
   button(confirm,'消してはじめる','next',()=>{
    answers=[];progress();town.reset()
    for(const p of pins){p.disabled=false;p.classList.remove('finished');p.querySelector('b').textContent='!'}
    resume()
   })
  })
 }
}
start().catch(e=>{console.error(e);$('hint').textContent='読みこめません。通信や3Dの設定を確かめてください。'})
