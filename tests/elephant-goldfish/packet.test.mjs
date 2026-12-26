import {test} from 'node:test'
import assert from 'node:assert/strict'
import {analyze, makePacket} from '../../skills/elephant-goldfish/scripts/study.mjs'

const fact = (key,source,values) => ({key,source,values})
const without = (study,s) => ({
  ...study, records:study.records.filter(r => r.source !== s),
  readings:(study.readings ?? []).filter(r => r.source !== s)
})

test('a second witness prevents a false reversal after a source goes missing', () => {
  const study = {
    records:[fact('first','a',{x:1}),fact('other','b',{x:1}),fact('unused','c',{x:0})],
    models:[{id:'wide',action:1,rows:[{x:0},{x:1}]},{id:'zero',action:0,rows:[{x:0}]}]
  }
  const packet = makePacket(study)
  assert.equal(packet.subsetOf,3)
  assert.deepEqual(packet.records,study.records.slice(0,2))
  const naive = {...study, records:study.records.slice(0,1)}
  assert.deepEqual(analyze(without(naive,'a')).actions,[1,0])
  assert.deepEqual(analyze(without(packet,'a')).actions,[1])
  assert.throws(() => makePacket({...study,records:[...study.records,fact('first','b',{x:0})]}),
    /conflicting/)
})

test('a failed test and an independent record both survive in a packet', () => {
  const study = {
    records:[fact('lot','archive',{x:0,y:1})],
    tests:[{id:'spot',cost:1}], readings:[{test:'spot',source:'lab',value:0}],
    models:[
      {id:'A',action:0,rows:[{x:0,y:1}],predicts:{spot:0}},
      {id:'B',action:1,rows:[{x:1,y:1}],predicts:{spot:1}}
    ]
  }
  const packet = makePacket(study)
  assert.deepEqual(packet.records,[fact('lot','archive',{x:0})])
  assert.deepEqual(packet.readings,study.readings)
  for (const source of ['archive','lab']) assert.deepEqual(analyze(without(packet,source)).actions,[0])
})

test('two witnesses can make an earlier one unnecessary even under single deletions', () => {
  const records = [fact('a','dial',{x:1}),fact('b','desk',{y:1}),fact('c','bench',{y:2})]
  const models = [
    {id:'A',action:1,rows:[{x:1,y:1},{x:1,y:2}]},
    {id:'B',action:0,rows:[{x:0,y:0}]},
    {id:'C',action:0,rows:[{x:1,y:0}]}
  ]
  const packet = makePacket({records,models})
  assert.deepEqual(packet.records,records.slice(1))
  assert.deepEqual(packet.originalSources,['dial','desk','bench'])
})

// Independent oracle. Use each candidate's full tuple set to see whether
// every fragment for a key can be true of a *single* tuple. Re-read original
// fragments for every omission. Never use the tool's joins or restores.
function compatible({records,readings,models}) {
  const keys = [...new Set(records.map(r => r.key))]
  return models.filter(m => readings.every(r => m.predicts[r.test] === r.value)
    && keys.every(k => m.rows.some(tuple => records.every(r => r.key !== k ||
      Object.entries(r.values).every(([f,v]) => tuple[f] === v))))).map(m => m.id)
}

test('generated partial reports preserve every listed model after any one source loss', () => {
  let seed = 37021
  function pick(n) {
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0
    return Math.floor(seed*n/4294967296)
  }
  const sources = ['scan','lab','meter','ticket']
  const cube = Array.from({length:8},(_,i) => ({a:i&1,b:i>>1&1,c:i>>2}))
  for (let run=0; run<256; run++) {
    const models = Array.from({length:6},(_,i) => ({
      id:'m'+i,action:i%3,rows:cube.filter((_,j) => i===0 || j===0 || pick(3)),
      predicts:{spot:i===0 ? 0 : pick(2)}
    }))
    const records = []
    for (let k=0; k<5; k++) {
      const row = cube[pick(cube.length)]
      for (const source of sources) {
        const fields = Object.entries(row).filter(() => !pick(3))
        if (fields.length) records.push(fact('k'+k,source,Object.fromEntries(fields)))
      }
    }
    const readings = run%3 ? [] : [{source:'meter',test:'spot',value:pick(2)}]
    const study = {models, records, readings, tests:[{id:'spot',cost:1}]}
    const packet = makePacket(study)
    for (const s of [null,...sources]) {
      const original = without(study,s), reduced = without(packet,s)
      const ids = compatible(original)
      assert.deepEqual(compatible(reduced),ids)
      assert.deepEqual(analyze(reduced).live.map(m => m.id),ids)
      if (s) {
        const baseline = analyze(study)
        const restored = baseline.rejected.filter(m => m.restores.includes(s)).map(m => m.id)
        assert.deepEqual(restored,ids.filter(id => !baseline.live.some(m => m.id===id)))
      }
    }
  }
})
