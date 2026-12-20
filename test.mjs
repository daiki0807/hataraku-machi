import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {validate,result,shuffle,submission} from './src/lesson.js'
const data=JSON.parse(readFileSync('data/automobile.json'))
validate(data)
const rows=data.missions.map(m=>m.choices.flatMap(c=>{
 const best=c.reasons.find(r=>r.best)
 assert.equal(new Set(c.reasons.map(r=>r.text)).size,4)
 assert.equal(new Set(c.reasons.map(r=>r.feedback)).size,4)
 return shuffle(c.reasons).map(r=>{
  const a=result(m,c,r)
  assert.equal(a.match,r===best);assert.equal(a.best,best.text)
  return a
 })
}))
let n=0
for(const a of rows[0])for(const b of rows[1])for(const c of rows[2]){
 const text=submission(data.title,[a,b,c])
 for(const x of [a,b,c])assert.ok(text.includes(x.action+'\n理由　'+x.reason+'\n判定　'+x.verdict))
 n++
}
console.log(n+' 通りの提出文を確認')
