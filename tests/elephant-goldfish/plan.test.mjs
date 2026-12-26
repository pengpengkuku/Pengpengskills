import {test} from 'node:test'
import assert from 'node:assert/strict'
import {analyze, decisionPaths} from '../../skills/elephant-goldfish/scripts/study.mjs'

// Small independent oracle. Enumerate all correct binary trees, keeping
// their per-model costs. No planner internals, weights or memoization.
function* costs(models, tests) {
  if (models.every(m => m.action === models[0].action)) {
    yield new Map(models.map(m => [m.id,0]))
    return
  }
  for (const t of tests) {
    const left = models.filter(m => !m.predicts[t.id])
    const right = models.filter(m => m.predicts[t.id])
    if (!left.length || !right.length) continue
    const rest = tests.filter(other => t !== other)
    for (const a of costs(left, rest)) for (const b of costs(right, rest)) {
      yield new Map([...a,...b].map(([id,cost]) => [id,cost+t.cost]))
    }
  }
}

function replay(plan, testList, model) {
  let node = plan, cost = 0
  const used = new Set()
  while (node.test) {
    assert.ok(!used.has(node.test))
    used.add(node.test)
    const test = testList.find(t => t.id === node.test)
    assert.equal(node.cost,test.cost)
    cost += test.cost
    const matches = node.branches.filter(b => b.value === model.predicts[test.id])
    assert.equal(matches.length,1)
    node = matches[0].then
  }
  assert.ok(node.models.includes(model.id))
  assert.ok(node.actions.includes(model.action))
  return {cost, actions:node.actions}
}

test('all decision labels on four worlds with unequal costs and priors agree with tree enumeration', () => {
  const tests = [['a',1],['b',2],['c',3],['d',2]].map(([id,cost]) => ({id,cost}))
  const signatures = ['0000','0110','1010','1101']
  const weights = [1,1,2,9]
  for (let mask=0; mask<16; mask++) {
    const models = signatures.map((row,i) => ({
      id:'m'+i, action:(mask >> i)&1,
      predicts:Object.fromEntries(tests.map((t,j) => [t.id,Number(row[j])]))
    }))
    const policies = [...costs(models,tests)]
    const weighted = prices => weights.reduce((sum,w,i) => sum + w*prices.get('m'+i),0)
    for (const objective of ['worst','mean']) {
      const result = analyze({objective,tests,models:objective === 'worst' ? models :
        models.map((m,i) => ({...m,weight:weights[i]}))})
      const prices = new Map(models.map(m => {
        const {cost,actions} = replay(result.plan,tests,m)
        assert.deepEqual(actions,[m.action])
        return [m.id,cost]
      }))
      assert.equal(result.worstCost, Math.max(...prices.values()))
      const target = objective === 'mean' ? weighted : p => Math.max(...p.values())
      assert.equal(target(prices), Math.min(...policies.map(target)))
      if (objective === 'mean') assert.equal(result.meanCost, weighted(prices)/13)
    }
  }
})

test('shared signatures protect unresolved actions while other branches can finish', () => {
  const tests = [{id:'ping',cost:1},{id:'scan',cost:9}]
  const models = [
    {id:'A',action:'S',predicts:{ping:0,scan:'x'}},
    {id:'B',action:'R',predicts:{ping:0,scan:'x'}},
    {id:'C',action:'R',predicts:{ping:1,scan:'y'}},
    {id:'D',action:'R',predicts:{ping:1,scan:'x'}}
  ]
  const result = analyze({tests,models})
  assert.equal(result.status,'indistinguishable')
  assert.equal(result.worstCost,1)
  assert.equal(result.plan.test,'ping')
  assert.deepEqual(decisionPaths(result.plan),[
    {checks:[{test:'ping', value:0}],cost:1,actions:['S','R'],models:['A','B']},
    {checks:[{test:'ping', value:1}],cost:1,actions:['R'],models:['C','D']}
  ])
  for (const [i,m] of models.entries()) {
    const outcome = replay(result.plan,tests,m)
    assert.deepEqual(outcome.actions, i<2 ? ['S','R'] : ['R'])
  }
  const blocked = analyze({tests,models:models.slice(0,2)})
  assert.equal(blocked.status,'indistinguishable')
  assert.equal(blocked.plan.test,undefined)
  assert.deepEqual(blocked.plan.actions,['S','R'])
})

test('identical action sets need no experiment, even when labels are mixed types', () => {
  const models = [0,'0','0',0].map((action,i) => ({
    id:String(i),action,predicts:{test:i<2}
  }))
  const result = analyze({models,tests:[{id:'test',cost:0}]})
  assert.equal(result.status,'indistinguishable')
  assert.equal(result.plan.test,undefined)
  assert.deepEqual(result.plan.actions,[0,'0'])
})

test('a missed forecast, a test not yet run and an exhaustive disproof are distinct', () => {
  const tests = [{id:'t',cost:0}]
  const models = [false,true].map(v => ({id:String(v),action:v,predicts:{t:v}}))
  assert.throws(() => analyze({models:[{id:'x',action:1}],tests}),/Missing/)
  const pending = analyze({models,tests})
  assert.equal(pending.status,'plan')
  assert.equal(pending.worstCost,0)
  assert.equal(analyze({models,tests,readings:[{test:'t',source:'a',value:'true'}]}).status,'no-match')
})

test('many outcomes on a single test still form a shallow tree', () => {
  const models = Array.from({length:500},(_,i) => ({id:String(i),action:i,predicts:{x:i}}))
  const result = analyze({models,tests:[{id:'x',cost:1}]})
  assert.equal(result.status,'plan')
  assert.equal(result.worstCost,1)
  assert.equal(result.plan.branches.length,500)
})

test('a bounded search reports its limit without a guessed solution', () => {
  const tests = Array.from({length:70},(_,i) => ({id:'k'+i,cost:1}))
  const models = tests.map((t,i) => ({
    id:String(i),action:i,predicts:Object.fromEntries(tests.map(other => [other.id,other===t]))
  }))
  const study = {models,tests}
  const limited = analyze(study)
  assert.equal(limited.status,'limit')
  assert.equal(limited.worstCost,undefined)
  assert.equal(limited.plan,undefined)
  const decided = analyze({...study,models:models.map(m => ({...m,action:'hold'}))})
  assert.equal(decided.status,'decided')
})
