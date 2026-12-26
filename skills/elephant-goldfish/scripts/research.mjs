#!/usr/bin/env node
import {readFileSync} from 'node:fs'
import {parseArgs} from 'node:util'
import {analyze, decisionPaths, makePacket} from './study.mjs'

const help = `Elephant & Goldfish | finite evidence and experiment design
  node scripts/research.mjs FILE.json [--omit SOURCE] [--inspect KEY] [--json]
  node scripts/research.mjs --demo [--omit till] [--inspect today/N7]
  node scripts/research.mjs FILE.json --packet   Emit a replayable subset as JSON
  node scripts/research.mjs FILE.json --html     Emit an offline decision report
  node scripts/research.mjs - --json     Read one UTF-8 JSON study from stdin

Use --inspect repeatedly for possible completions. --omit is hypothetical.
No files are changed. See references/research.md for the model assumptions.
Exit 0 for an export, a decision or a separating plan, 2 for an unresolved result,
1 for invalid input. A plan is a prediction. No tests have been run.`

function parseStudy(file) {
  const source = new TextDecoder('utf-8', {fatal:true}).decode(readFileSync(file))
  const study = JSON.parse(source)
  // JSON.parse can silently round decimals to integers or keep just the
  // last duplicate key. Check the tokens in the already-valid JSON text.
  let members = 0
  const tokens = /"(?:[^"\\]|\\.)*"\s*(:)?|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g
  for (const [,colon,number] of source.matchAll(tokens)) {
    if (colon) members++
    if (number && (/[.eE]/.test(number) || !Number.isSafeInteger(Number(number)))) {
      throw new Error('Use safe integer literals or exact string labels for readings and actions.')
    }
  }
  const pending = [study]
  while (pending.length) {
    const value = pending.pop()
    if (!value || typeof value !== 'object') continue
    if (!Array.isArray(value)) members -= Object.keys(value).length
    for (const child of Object.values(value)) pending.push(child)
  }
  if (members) throw new Error('Duplicate JSON key. Keep repeated observations in separate records.')
  return study
}

const quote = value => JSON.stringify(value)
const show = items => items.map(quote).join(', ')

function printPlan(report) {
  if (report.first?.length) {
    const metric = report.objective === 'mean' ? 'meanCost' : 'worstCost'
    console.log('Best ' + report.objective + ' total by candidate first check')
    console.log(report.first.map(row => quote(row.test) + ' ' + row[metric]).join(' | '))
  }
  for (const path of decisionPaths(report.plan)) {
    const readings = path.checks.map(c => quote(c.test) + '=' + quote(c.value)).join(' → ')
    const action = path.actions.length === 1 ? 'Action ' : 'Unresolved '
    console.log((readings ? readings + ' | ' : '') + action + show(path.actions) +
      ' | cost ' + path.cost + ' | models ' + show(path.models))
  }
}

function print(report) {
  const {coverage:c, status, unit, omitted} = report
  if (report.question) console.log(report.question)
  for (const premise of report.assumptions ?? []) console.log('Assumption ' + quote(premise))
  if (report.subsetOf !== undefined) {
    console.log('Witness subset of ' + report.subsetOf + ' reports. Use originals for new models or joint omissions.')
  }
  if (omitted !== undefined) console.log('Hypothetical omission of ' + quote(omitted))
  console.log(status + ' | ' + c.reports + ' reports, ' + c.keys + ' keys, ' +
    c.partial + ' partial, ' + c.repeats + ' repeated values')
  if (c.unobserved) console.log('No reports for ' + show(c.unobserved))
  for (const reading of report.readings) console.log('Measured ' + quote(reading))
  if (report.conflicts) {
    for (const conflict of report.conflicts) console.log('Conflict ' + quote(conflict))
    return console.log('Resolve source or scope disagreements before choosing an action.')
  }
  for (const r of report.rejected) {
    console.log('Excluded ' + quote(r.id) + ' (' + r.count + ' mismatches) ' + quote(r.witness))
    if (r.restores.length) console.log('  Would fit after omitting any one of ' + show(r.restores))
  }
  if (status === 'no-match') return console.log('No model fits. Recheck the observations and model set.')
  console.log('Compatible among the listed models ' + show(report.live.map(m => m.id)))
  for (const record of report.inspected ?? []) console.log('Observed and possible ' + quote(record))
  for (const tie of report.ties ?? []) console.log('Identical forecasts, different actions ' + quote(tie))
  if (status === 'limit') return console.log('Exact search limit reached. No optimal policy established.')
  if (status === 'indistinguishable') {
    console.log('No guaranteed decision. This policy only narrows the action set as far as the listed tests can.')
  }
  console.log('Worst cost ' + report.worstCost +
    (report.meanCost === undefined ? '' : ', weighted mean ' + report.meanCost) +
    (unit ? ' ' + unit : '') + ' (' + report.objective + ' objective)')
  printPlan(report)
  if (report.plan.test) console.log('If a reading is outside its listed branches, stop and recheck the study.')
}

function omitSource(study, source) {
  const records = study.records ?? [], readings = study.readings ?? []
  const kept = records.filter(r => r.source !== source)
  const measured = readings.filter(r => r.source !== source)
  if (records.length === kept.length && readings.length === measured.length &&
      !study.originalSources?.includes(source)) {
    throw new Error('Unknown source to omit ' + quote(source))
  }
  return {...study, records:kept, readings:measured}
}

function renderHtml(study, omitted) {
  const base = analyze(omitted === undefined ? study : omitSource(study, omitted))
  const sources = omitted !== undefined ? [] : [...new Set([
    ...(study.originalSources ?? []), ...base.coverage.sources,
    ...(study.readings ?? []).map(r => r.source)
  ])]
  function scenario(result, without) {
    const {plan, first, inspected, ...summary} = result
    return {...summary, without, paths:plan ? decisionPaths(plan, {stepCosts:true}) : []}
  }
  const scenarios = [scenario(base, omitted ?? null)]
  for (const source of sources) {
    scenarios.push(scenario(analyze(omitSource(study, source)), source))
  }
  const data = JSON.stringify({scenarios}).replaceAll('<','\\u003c')
  const html = readFileSync(new URL('../assets/report.html', import.meta.url), 'utf8')
  const license = readFileSync(new URL('../LICENSE', import.meta.url), 'utf8')
    .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  return html.replace('<!--REPORT_LICENSE-->', () => license)
    .replace('<!--REPORT_DATA-->', () => data)
}

function main() {
  const {values, positionals} = parseArgs({allowPositionals:true, options:{
    demo:{type:'boolean'}, json:{type:'boolean'}, packet:{type:'boolean'}, html:{type:'boolean'},
    help:{type:'boolean',short:'h'},
    inspect:{type:'string',multiple:true}, omit:{type:'string',multiple:true}
  }})
  if (values.help) return console.log(help)
  if ([values.html,values.packet,values.json].filter(Boolean).length > 1) {
    throw new Error('Select one output format.')
  }
  if (values.omit?.length > 1) throw new Error('Omit one source at a time.')
  const omitted = values.omit?.[0]
  if (positionals.length + Number(!!values.demo) !== 1) throw new Error(help)
  const file = values.demo ? new URL('../references/print-shop.json', import.meta.url) :
    positionals[0] === '-' ? 0 : positionals[0]
  const study = parseStudy(file)
  if (values.html) {
    if (values.inspect) throw new Error('Use --inspect with text or JSON output.')
    return console.log(renderHtml(study, omitted))
  }
  if (values.packet) {
    if (values.omit !== undefined || values.inspect) {
      throw new Error('Make a packet from the full study before omitting a source or inspecting a key.')
    }
    return console.log(JSON.stringify(makePacket(study), null, 2))
  }
  const input = omitted === undefined ? study : omitSource(study, omitted)
  const report = analyze(input, {inspect:values.inspect})
  if (omitted !== undefined) report.omitted = omitted
  if (values.json) console.log(JSON.stringify(report, null, 2))
  else print(report)
  if (!['decided','plan'].includes(report.status)) process.exitCode = 2
}

try {
  main()
} catch (error) {
  console.error('research: ' + error.message)
  process.exitCode = 1
}
