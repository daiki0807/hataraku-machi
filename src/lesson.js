export function validate(data){
 if(!["factory","farm","port"].includes(data.theme))throw Error("背景を確認してください")
 if(data.missions.length!==3)throw Error('3つの仕事が必要です')
 for(const m of data.missions){
  if(!m.scene||!m.worker||!m.end||!m.label||!/^#[a-f0-9]{6}$/i.test(m.color)||m.choices.length!==3)throw Error('場面の設定を確認してください')
  for(const c of m.choices){
   if(!c.action||c.reasons.length!==4||c.reasons.filter(r=>r.best).length!==1||c.reasons.some(r=>!r.text||!r.feedback||typeof r.best!=='boolean'))throw Error('理由を確認してください')
  }
 }
}
export function shuffle(rows){
 const a=[...rows]
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
export function result(m,c,r){
 const best=c.reasons.find(row=>row.best)
 return {title:m.label,action:c.action,reason:r.text,match:r.best,verdict:r.best?'一番ぴったり':'もう少し',best:best.text}
}
export function submission(title,answers){
 return [title,...answers.map((a,i)=>[
  (i+1)+'．'+a.title,'工夫　'+a.action,'理由　'+a.reason,'判定　'+a.verdict,...(a.match?[]:['一番合う理由　'+a.best])
 ].join('\n'))].join('\n\n')
}
