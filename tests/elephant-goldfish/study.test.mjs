import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {analyze, joinRecords} from '../../skills/elephant-goldfish/scripts/study.mjs'

const example = () => JSON.parse(readFileSync(
  new URL('../../skills/elephant-goldfish/references/print-shop.json', import.meta.url), 'utf8'))
const report = (key, source, values) => ({key,source,values})

test('print shop quotes from a partial order and separates possibility from observation', () => {
  const study = example()
  const before = structuredClone(study)
  const result = analyze(study, {inspect:['today/N7']})
  assert.deepEqual(study,before)
  assert.equal(result.status,'decided')
  assert.deepEqual(result.actions,[15])
  assert.equal(result.worstCost,0)
  assert.equal(result.coverage.partial,2)
  const [record] = result.inspected
  assert.deepEqual(record.values,{price:9})
  assert.deepEqual(record.compatible,[{id:'A',rows:[{booklets:2,price:9}]}])
  assert.deepEqual(result.rejected[0].restores,['till'])
  study.records = study.records.filter(r => r.source !== 'till')
  const next = analyze(study)
  assert.deepEqual(next.coverage.unobserved,['price'])
  assert.equal(next.coverage.partial,2)
  assert.deepEqual(next.actions,[15,17])
  assert.equal(next.plan.test,'one copy')
  assert.equal(next.worstCost,2)
})

test('one joint row per key and a fixed model across keys', () => {
  const models = [
    {id:'joint',action:'go',rows:[{x:2,y:5},{x:3,y:9}]},
    {id:'swapped',action:'hold',rows:[{x:2,y:9},{x:3,y:5}]}
  ]
  const records = [report('a','left',{x:2}),report('a','right',{y:5}),report('b','right',{y:9})]
  const result = analyze({models,records})
  assert.deepEqual(result.actions,['go'])
  assert.deepEqual(result.rejected[0].witness.values,{x:2,y:5})
  assert.deepEqual(result.rejected[0].restores.sort(),['left','right'])
  records.push(report('b','left',{x:2}))
  const miss = analyze({models,records})
  assert.equal(miss.status,'no-match')
  assert.equal(miss.plan,undefined)
  assert.equal(miss.rejected.length,2)
})

test('a genuine conflict blocks action even when another source votes with the first', () => {
  const study = example()
  const copy = report('today/N7','copy',{price:9})
  const conflict = report('today/N7','counter',{price:11})
  study.records.push(copy, conflict)
  for (const records of [study.records, study.records.slice().reverse()]) {
    const result = analyze({...study, records})
    assert.equal(result.status,'conflict')
    assert.equal(result.plan,undefined)
    assert.equal(result.conflicts[0].claims.length,2)
    assert.equal(result.conflicts[0].key,'today/N7')
    assert.equal(result.coverage.repeats,1)
    assert.equal(joinRecords(records).joined.some(r => r.key === 'today/N7'),false)
  }
})

test('repeated zero, false, and codes retain identity and source locations', () => {
  const zero = {x:0, flag:false, id:'007'}
  const records = [1,3].map(at => ({...report('v3/07','log',zero),at}))
  const {joined,coverage} = joinRecords([...records,report('v2/07','log',{id:7})])
  assert.equal(coverage.repeats,3)
  assert.equal(coverage.keys,2)
  assert.deepEqual(joined[0].values,zero)
  assert.deepEqual(joined[0].origins.x,[{source:'log',at:1},{source:'log',at:3}])
  const study = {records, models:[{id:'A',action:0,rows:[zero]},
    {id:'B',action:1,rows:[{...zero,id:7}]}]}
  assert.deepEqual(analyze(study).actions,[0])
})

test('a suspect origin must repair every contradiction before a model can return', () => {
  const records = [report('a','one',{x:1}),report('b','two',{x:1})]
  const models = [{id:'A',action:1,rows:[{x:1}]},{id:'B',action:0,rows:[{x:0}]}]
  assert.deepEqual(analyze({records,models}).rejected[0].restores,[])
  records[1].source = 'one'
  assert.deepEqual(analyze({records,models}).rejected[0].restores,['one'])
  records.push(report('a','independent',{x:1}))
  assert.deepEqual(analyze({records,models}).rejected[0].restores,[])
})

test('test readings revise the policy, preserve sources and admit an unlisted outcome', () => {
  const study = example()
  study.records = []
  const reading = {test:'one copy',value:5,source:'bench'}
  const result = analyze({...study,readings:[reading]})
  assert.equal(result.status,'decided')
  assert.deepEqual(result.actions,[17])
  assert.equal(result.worstCost,0)
  assert.equal(result.rejected[0].witness.predicted,7)
  assert.equal(result.rejected[0].witness.observed,5)
  assert.deepEqual(result.rejected[0].restores,['bench'])
  assert.equal(analyze({...study, readings:[{...reading,value:99}]}).status,'no-match')
  assert.equal(analyze({...study, readings:[reading,{...reading,value:7}]}).status,'conflict')
})

test('invalid contracts neither silently drop evidence nor guess forecasts or weights', () => {
  for (const change of [
    s => {s.models[0].rows[0].price = null},
    s => {delete s.models[0].rows[0].price},
    s => {s.models[1].id = s.models[0].id},
    s => {s.tests.push(s.tests[0])},
    s => {s.tests[1].cost = -1},
    s => {s.tests[1].cost = Number.MAX_SAFE_INTEGER},
    s => {s.models[0].weight = 2},
    s => {s.objective = 'mean'},
    s => {s.assumptions = 'unspecified'},
    s => {s.records[0].values = {}},
    s => {s.records[0].source = ' '},
    s => {s.records[0].values.price = 3.5},
    s => {delete s.models[1].predicts['one copy']},
    s => {s.readings = [{test:'other',value:0,source:'bench'}]},
    s => {s.recodrs = []}
  ]) {
    const study = example()
    change(study)
    assert.throws(() => analyze(study),TypeError)
  }
})
