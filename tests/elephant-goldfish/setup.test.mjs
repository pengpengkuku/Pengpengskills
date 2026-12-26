import {test} from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {analyze, decisionPaths, makePacket} from '../../skills/elephant-goldfish/scripts/study.mjs'

const example = {
  tests:[
    {id:'calibrate',cost:1,group:'bench',nextCost:1},
    {id:'measure',cost:7,group:'bench',nextCost:2},
    {id:'inspect',cost:4}
  ],
  models:[0,1].map(i => ({
    id:'m'+i, action:i, predicts:{calibrate:0,measure:i,inspect:i}
  }))
}

test('a common reading can reduce total cost, and completed setup is never billed twice', () => {
  const result=analyze(example)
  assert.equal(result.worstCost,3)
  assert.equal(result.plan.test,'calibrate')
  assert.equal(result.plan.branches.length,1)
  assert.equal(result.plan.branches[0].then.cost,2)
  assert.deepEqual(decisionPaths(result.plan).map(p=>p.cost),[3,3])
  const ready={...example,readings:[{test:'calibrate',source:'bench log',value:0}]}
  for (const input of [ready,makePacket(ready)]) {
    const next=analyze(input)
    assert.equal(next.plan.test,'measure')
    assert.equal(next.worstCost,2)
  }
  const fixed={...example,tests:example.tests.map(({id,cost})=>({id,cost}))}
  assert.equal(analyze(fixed).worstCost,4)
})

test('a changed quote needs a named group, exact costs and safe sums', () => {
  const run=edit=>analyze({...example,tests:[{...example.tests[0],...edit},...example.tests.slice(1)]})
  for (const edit of [{group:''},{group:undefined},{nextCost:undefined},{nextCost:-1},
    {nextCost:1.25},{nextCost:Number.MAX_SAFE_INTEGER}]) assert.throws(()=>run(edit),TypeError)
  assert.equal(run({cost:0,nextCost:0}).worstCost,2)
  assert.equal(run({group:'other'}).worstCost,4)
})

// Independently enumerate unused actions including non-splitting actions.
// Return both objectives, with no merging or dominance rules from the solver.
function exhaustive(models, tests, paid, mean) {
  if (models.every(m=>m.action===models[0].action)) return [0,0]
  const choices=[]
  for (const t of tests) {
    const rest=tests.filter(x=>x!==t)
    const price=paid.includes(t.group) ? t.nextCost : t.cost
    const after=t.group===undefined ? paid : [...paid,t.group]
    const parts=Object.values(Object.groupBy(models,m=>m.predicts[t.id]))
    const children=parts.map(p=>exhaustive(p,rest,after,mean))
    const worst=price+Math.max(...children.map(x=>x[1]))
    const total=models.reduce((n,m)=>n+price*m.weight,0)+children.reduce((n,x)=>n+x[0],0)
    choices.push([total,worst])
  }
  return choices.sort(([a,b],[c,d])=>(mean && a-c) || b-d)[0] ?? [Infinity,Infinity]
}

test('mixed setups, surcharges, free follow-ups and weighted branches match unpruned search', () => {
  for (const rates of [[2,0,7,2],[1,8,2,5],[0,0,3,0],[4,3,7,1]]) {
    const tests=[
      {id:'a',cost:rates[0],group:'X',nextCost:rates[1]},
      {id:'b',cost:rates[2],group:'X',nextCost:rates[3]},
      {id:'c',cost:3,group:'Y',nextCost:1},
      {id:'d',cost:1,group:'Y',nextCost:0}
    ]
    for (let mask=0;mask<16;mask++) {
      const models=['0000','0100','1010','1111'].map((s,i)=>({
        id:'m'+i,weight:[1,2,5,1][i],action:(mask>>i)&1,
        predicts:Object.fromEntries(tests.map((t,j)=>[t.id,Number(s[j])]))
      }))
      for (const mean of [false,true]) {
        const [total,worst]=exhaustive(models,tests,[],mean)
        const out=analyze({tests,models:mean?models:models.map(({weight,...m})=>m),
          objective:mean?'mean':'worst'})
        assert.equal(out.worstCost,worst)
        if (mean) assert.equal(out.meanCost,total/9)
        for (const model of models) {
          const paid=new Set(),used=new Set()
          let n=out.plan
          while(n.test) {
            assert.ok(!used.has(n.test))
            used.add(n.test)
            const t=tests.find(t=>t.id===n.test)
            assert.equal(n.cost,paid.has(t.group)?t.nextCost:t.cost)
            paid.add(t.group)
            n=n.branches.find(b=>b.value===model.predicts[t.id]).then
          }
          assert.deepEqual(n.actions,[model.action])
        }
      }
    }
  }
})

test('offline scenarios show the charged price at each step, including after omission', () => {
  const cli=fileURLToPath(new URL('../../skills/elephant-goldfish/scripts/research.mjs',import.meta.url))
  const input=JSON.stringify({...example,readings:[{test:'calibrate',source:'log',value:0}]})
  const page=spawnSync(process.execPath,[cli,'-','--html'],{input,encoding:'utf8'})
  assert.equal(page.status,0,page.stderr)
  const {scenarios}=JSON.parse(page.stdout.match(/id="payload">([\s\S]*?)<\/script>/)[1])
  assert.deepEqual(scenarios.map(s=>s.paths[0].checks.map(c=>c.cost)),[[2],[1,2]])
})
