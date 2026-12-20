export const groups={
 'カメラ':{pitch:['高さの角度',36,21,60],yaw:['左右の角度',-5,-25,25],zoom:['拡大率',1,.65,1.4,.01],cx:['中心の左右',0,-3,3,.1],cy:['中心の高さ',.85,-2,3,.05]},
 '人の形':{size:['大きさ',1,.65,1.4,.01],head:['頭',1,.65,1.35,.01],body:['体の幅',1,.7,1.3,.01],eye:['目',1,.5,2,.05],limb:['手足',1,.8,1.25,.05]},
 '動き':{speed:['歩く速さ',5,1,12,.1],stride:['足の速さ',3,1,6,.1],bounce:['上下の動き',.1,0,.3,.01],swing:['手足の振り',.58,0,1,.01],turn:['向きの変化',16,2,30],wave:['手を振る速さ',4,0,10,.1],drive:['車の速さ',1,0,4,.1],cars:['車の台数',2,0,3]},
 '建物と道':{height:['建物の高さ',1,.6,1.4,.02],width:['建物の幅',1,.7,1.12,.01],angle:['建物の向き',.16,0,.5,.01],spacing:['建物の間隔',5.4,4.9,5.9,.05],window:['窓の幅',1,.5,1.15,.01],land:['地面の広さ',1,.95,1.22,.01],thick:['地面の厚み',1,.6,1.6,.05],road:['道の幅',1,.78,1.28,.01],tree:['木の大きさ',1,.5,1.4,.05],trees:['木の本数',12,0,12]},
 '光と色':{light:['全体の明るさ',1.8,.4,3,.1],sun:['日差し',2.1,0,4,.1],direction:['光の向き',-6,-15,15],grass:['芝生','#9bdf83'],shadow:['影の濃さ',.19,0,.5,.01],round:['角の丸み',.13,.02,.33,.01]},
 '文字と操作':{font:['文字サイズ',20,16,28],line:['行間',1.6,1.35,2,.05],ruby:['ふりがな',.55,.4,.8,.05],pad:['余白',21,10,40],button:['ボタンの高さ',54,44,80],hit:['タップの広さ',54,35,85],distance:['話す距離',1.19,1.12,1.48,.01],fade:['画面切替（秒）',.18,0,.8,.02]},
 '音と負荷':{volume:['音量',.06,0,.2,.01],tone:['音の高さ',600,250,950,10],duration:['音の長さ',.12,.04,.4,.01],pixel:['解像度',1.5,.6,2,.1],fps:['毎秒の描画数',30,10,60,5]}
}
const all=Object.entries(Object.assign({},...Object.values(groups)))
export const defaults=Object.fromEntries(all.map(([k,a])=>[k,a[1]]))
export function clean(obj){
 const out={...defaults}
 for(const [k,[,d,min,max]] of all){
  const n=obj[k]
  if(typeof d==='string'?/^#[a-f0-9]{6}$/i.test(n):Number.isFinite(n)&&n>=min&&n<=max&&(Number.isInteger(d)&&['cars','trees'].includes(k)?Number.isInteger(n):true))out[k]=n
 }
 return out
}
export function editor(s,repaint){
 const initial={...s},panel=document.createElement('aside')
 document.body.append(panel)
 panel.innerHTML='<div class="bar"><strong>町の調整</strong><button id="hide">閉じる</button><button id="base">変更前</button><button id="now">変更後</button></div><div id="fields"></div><button id="light">軽量モード</button><button id="reset">全て戻す</button><p>この端末の設定</p><input id="name" placeholder="設定の名前" maxlength="36"><button id="save">保存</button><select id="list"></select><button id="load">読込</button><button id="download">書き出し</button><label>設定を開く<input id="upload" type="file" accept=".json"></label><output></output>'
 const find=a=>panel.querySelector('#'+a),msg=t=>panel.querySelector('output').textContent=t
 const fields={},pairs={},prefix='town-v1:'
 let draft={...s},before=false,frame
 function apply(){
  Object.assign(s,before?initial:draft)
  for(const k in fields){fields[k].value=s[k];if(pairs[k])pairs[k].value=s[k]}
  find('base').disabled=before;find('now').disabled=!before
  find('fields').inert=before
  cancelAnimationFrame(frame);frame=requestAnimationFrame(repaint)
 }
 function update(obj){draft=clean(obj);before=false;apply()}
 for(const [title,items] of Object.entries(groups)){
  const d=document.createElement('details');find('fields').append(d)
  d.innerHTML='<summary>'+title+'</summary>';d.open=title==='カメラ'
  for(const [k,[label,v,min,max,step=1]] of Object.entries(items)){
   const row=document.createElement('label');d.append(row);row.textContent=label
   const input=document.createElement('input');row.append(input);fields[k]=input
   if(typeof v==='string')input.type='color'
   else{
    Object.assign(input,{type:'range',min,max,step})
    const n=input.cloneNode();n.type='number';pairs[k]=n;row.append(n)
    n.onchange=()=>{if(n.checkValidity())draft[k]=+n.value;apply()}
   }
   input.oninput=()=>{draft[k]=input.type==='color'?input.value:+input.value;apply()}
  }
  const reset=document.createElement('button');d.append(reset);reset.textContent='この組を戻す'
  reset.onclick=()=>{for(const k in items)draft[k]=initial[k];apply()}
 }
 const open=document.createElement('button');open.id='show';open.textContent='調整';document.body.append(open);open.hidden=true
 find('hide').onclick=()=>{panel.hidden=true;open.hidden=false}
 open.onclick=()=>{panel.hidden=false;open.hidden=true}
 find('base').onclick=()=>{before=true;apply()};find('now').onclick=()=>{before=false;apply()}
 find('light').onclick=()=>update({...draft,pixel:.85,fps:20,cars:1,trees:6,shadow:0})
 find('reset').onclick=()=>update(initial)
 function list(){
  try{find('list').replaceChildren(...Object.keys(localStorage).filter(k=>k.startsWith(prefix)).map(k=>new Option(k.slice(prefix.length),k)))}
  catch{msg('端末保存を利用できません')}
 }
 find('save').onclick=()=>{
  const key=prefix+(find('name').value.trim()||'設定')
  try{localStorage.setItem(key,JSON.stringify(draft));list();find('list').value=key;msg('変更後の設定を保存しました')}catch{msg('保存できません')}
 }
 find('load').onclick=()=>{try{update(JSON.parse(localStorage.getItem(find('list').value)));msg('読み込みました')}catch{msg('設定を選んでください')}}
 find('download').onclick=()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(draft,null,2)],{type:'application/json'}));a.download='appearance.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
 find('upload').onchange=async e=>{try{const obj=JSON.parse(await e.target.files[0].text());if(!('zoom' in obj))throw Error();update(obj);msg('読み込みました')}catch{msg('設定を確認してください')}}
 list();apply()
}
