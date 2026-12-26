import assert from 'node:assert/strict'
import {test} from 'node:test'
import {fileURLToPath} from 'node:url'
import {spawnSync} from 'node:child_process'

const cli = fileURLToPath(new URL('../../skills/elephant-goldfish/scripts/research.mjs',import.meta.url))
function run(args, input, status = 0) {
  const p = spawnSync(process.execPath, [cli,...args], {input, encoding:'utf8'})
  assert.equal(p.status,status,p.stderr + p.stdout)
  return p
}

test('demo and hypothetical omission are usable from another working directory', () => {
  const actual = JSON.parse(run(['--demo','--inspect','today/N7','--json']).stdout)
  assert.equal(actual.inspected[0].compatible[0].rows[0].booklets,2)
  const missing = JSON.parse(run(['--demo','--omit','till','--json']).stdout)
  assert.deepEqual(missing.actions,[15,17])
  assert.equal(missing.omitted,'till')
  assert.equal(missing.plan.test,'one copy')
  assert.match(run(['--demo','--omit','unknown'],undefined,1).stderr,/Unknown source/)
})

test('JSON stdin preserves typed labels and non-ASCII evidence and reports an unresolved result', () => {
  const data = {question:'Field "x": 旅程', models:[{id:'a',action:0},{id:'b',action:'0'}]}
  const report = JSON.parse(run(['-','--json'],'\ufeff'+JSON.stringify(data),2).stdout)
  assert.equal(report.question,data.question)
  assert.equal(report.status,'indistinguishable')
  assert.deepEqual(report.ties[0].actions,[0,'0'])
})

test('duplicate or malformed JSON gets no decision', () => {
  for (const input of ['{', '{"models":[],"models":[{"id":"x","action":1}]}',
    '{"models":[{"id":"x","action":1,"\\u0061ction":0}]}']) {
    const failed = run(['-','--json'], input, 1)
    assert.equal(failed.stdout,'')
    assert.ok(failed.stderr)
  }
})

test('a witness packet can be replayed on stdin and keeps its scope visible', () => {
  const packet = run(['--demo','--packet']).stdout
  assert.equal(JSON.parse(packet).records.length,1)
  const replay = JSON.parse(run(['-','--json'],packet).stdout)
  assert.equal(replay.subsetOf,4)
  assert.deepEqual(replay.actions,[15])
  assert.deepEqual(JSON.parse(run(['-','--json','--omit','bindery'],packet).stdout).actions,[15])
  const omission = run(['-','--omit','till'],packet).stdout
  assert.match(omission,/"one copy"=7 .*Action 15 .*cost 2 .*"A"/)
  assert.match(omission,/"one copy"=5 .*Action 17 .*cost 2 .*"B"/)
})

test('silent rounding and a second omission cannot manufacture a decision', () => {
  for (const value of ['1.000000000000000001','1e-400','9007199254740993']) {
    const study = '{"models":[{"id":"rounding","action":' + value + '}]}'
    assert.equal(run(['-'], study, 1).stdout,'')
    const quoted = '{"models":[{"id":"rounding","action":"' + value + '"}]}'
    assert.equal(JSON.parse(run(['-','--json'], quoted).stdout).actions[0],value)
  }
  assert.equal(run(['--demo','--omit','till','--omit','bindery'],undefined,1).stdout,'')
})

function embedded(html) {
  const match = html.match(/<script type="application\/json" id="payload">([\s\S]*?)<\/script>/)
  assert.ok(match)
  return JSON.parse(match[1]).scenarios
}

test('offline report binds the original and packet to the same named scenarios', () => {
  const base = embedded(run(['--demo','--html']).stdout)
  const packet = run(['--demo','--packet']).stdout
  const compact = embedded(run(['-','--html'],packet).stdout)
  assert.deepEqual(base.map(s => s.without),[null,'bindery','till'])
  assert.equal(base[0].assumptions.length,2)
  assert.deepEqual(compact[2].assumptions,base[0].assumptions)
  const decisions = items => items.map(({without,live,paths}) => ({without,live,paths}))
  assert.deepEqual(decisions(compact),decisions(base))
  const single = embedded(run(['--demo','--html','--omit','till']).stdout)
  assert.deepEqual(single,[base[2]])
  assert.deepEqual(single[0].paths.map(p => [p.checks[0].value,p.actions[0],p.cost]),[[7,15,2],[5,17,2]])
})

test('untrusted labels stay data, including a closing script tag', () => {
  const question = '</script><script>unexpected()</script>'
  const input = JSON.stringify({question, models:[{id:'a',action:question}]})
  const html = run(['-','--html'],input).stdout
  assert.ok(!html.includes(question))
  assert.equal(embedded(html)[0].question,question)
  assert.match(html,/SPDX-License-Identifier: LicenseRef-MITNC-1.0/)
})

test('a hold stays a hold in the text a technician reads', () => {
  const study = {models:[{id:'A',action:1,predicts:{t:5}},{id:'B',action:2,predicts:{t:5}}],
    tests:[{id:'t',cost:3}]}
  const hold = run(['-'],JSON.stringify(study),2).stdout
  assert.match(hold,/Unresolved 1, 2/)
  assert.doesNotMatch(hold,/Action [12]/)
  study.readings = [{test:'t',source:'first',value:8}]
  const miss = run(['-'],JSON.stringify(study),2).stdout
  assert.match(miss,/No model fits/)
  assert.match(miss,/"predicted":5/)
  assert.doesNotMatch(miss,/Action [12]/)
  study.readings.push({test:'t',source:'second',value:5})
  const conflict = run(['-'],JSON.stringify(study),2).stdout
  assert.match(conflict,/Conflict .*first.*second/)
  assert.doesNotMatch(conflict,/Action [12]/)
})

test('incompatible export flags never write a partial packet or report', () => {
  for (const args of [['--html','--json'],['--html','--inspect','today/N7'],
    ['--packet','--omit','till'],['--packet','--inspect','today/N7']]) {
    assert.equal(run(['--demo',...args],undefined,1).stdout,'')
  }
})
