import { design } from './plan.mjs'
export { decisionPaths } from './plan.mjs'

function requireThat(ok, message) {
  if (!ok) throw new TypeError(message)
}

function object(value, path, permitted) {
  requireThat(value !== null && typeof value === 'object' &&
    [null, Object.prototype].includes(Object.getPrototypeOf(value)), path + ' must be an object')
  if (permitted) {
    for (const k of Object.keys(value)) {
      requireThat(permitted.includes(k), path + ' has unknown field ' + JSON.stringify(k))
    }
  }
}

function list(value, path) {
  requireThat(Array.isArray(value), path + ' must be an array')
}

function name(value, path) {
  requireThat(typeof value === 'string' && value.trim().length > 0 && value === value.trim(),
    path + ' must be a nonempty string without outer whitespace')
}

function scalar(value, path) {
  requireThat(typeof value === 'boolean' || Number.isSafeInteger(value) ||
    (typeof value === 'string' && value.trim().length > 0),
    path + ' must be an exact integer, boolean or nonempty string')
}

function fields(values, path) {
  object(values, path)
  const keys = Object.keys(values)
  requireThat(keys.length, path + ' cannot be empty')
  for (const k of keys) {
    name(k, path + ' field')
    scalar(values[k], path + '.' + k)
  }
  return keys
}

function itemMap(items, path, permitted) {
  list(items, path)
  const index = new Map()
  for (const [i,item] of items.entries()) {
    const at = path + '[' + i + ']'
    object(item, at, permitted)
    name(item.id, at + '.id')
    requireThat(!index.has(item.id), path + ' repeats id ' + item.id)
    index.set(item.id, item)
  }
  return index
}

function validate(study) {
  object(study, 'study', ['question','assumptions','unit','records','models','tests','readings','objective','subsetOf','originalSources'])
  const {models, tests = [], objective = 'worst', readings = []} = study
  if (study.question !== undefined) name(study.question, 'question')
  if (study.assumptions !== undefined) {
    list(study.assumptions, 'assumptions')
    for (const condition of study.assumptions) name(condition, 'assumption')
  }
  if (study.unit !== undefined) name(study.unit, 'unit')
  if (study.subsetOf !== undefined) {
    const n = study.subsetOf
    requireThat(Number.isSafeInteger(n) && n >= (study.records ?? []).length,
      'subsetOf must count the original reports')
  }
  if (study.originalSources !== undefined) {
    requireThat(study.subsetOf !== undefined, 'Only packets have originalSources')
    list(study.originalSources, 'originalSources')
    for (const source of study.originalSources) name(source, 'originalSources entry')
  }
  requireThat(['worst','mean'].includes(objective), 'objective must be worst or mean')
  const byTest = itemMap(tests, 'tests', ['id','cost','group','nextCost'])
  let maxCost = 0
  for (const {id,cost,group,nextCost} of tests) {
    requireThat(Number.isSafeInteger(cost) && cost >= 0, id + ' needs a nonnegative integer cost')
    if (group !== undefined || nextCost !== undefined) {
      name(group, id + '.group')
      requireThat(Number.isSafeInteger(nextCost) && nextCost >= 0,
        id + ' needs a nonnegative integer nextCost')
    }
    maxCost += Math.max(cost, nextCost ?? 0)
  }
  itemMap(models, 'models', ['id','action','rows','predicts','weight'])
  requireThat(models.length, 'Provide at least one model')
  let mass = 0
  for (const model of models) {
    const {id,action,predicts = {},weight} = model
    scalar(action, id + '.action')
    object(predicts, id + '.predicts')
    for (const k of Object.keys(predicts)) requireThat(byTest.has(k), id + ' predicts unknown test ' + k)
    for (const test of tests) {
      const path = id + '.predicts.' + test.id
      requireThat(Object.hasOwn(predicts, test.id), 'Missing ' + path)
      scalar(predicts[test.id], path)
    }
    if (objective === 'mean') {
      requireThat(Number.isSafeInteger(weight) && weight > 0, id + ' needs a positive integer weight')
      mass += weight
    } else requireThat(weight === undefined, 'Use objective "mean" for supplied weights')
  }
  requireThat(Number.isSafeInteger(mass) && Number.isSafeInteger(maxCost * (mass || 1)),
    'Total costs or weights exceed safe integer precision. Rescale the inputs.')
  list(readings, 'readings')
  for (const [i,r] of readings.entries()) {
    object(r, 'readings[' + i + ']', ['source','at','test','value'])
    requireThat(byTest.has(r.test), 'Unknown test in readings[' + i + ']')
  }
}

// Merge reports only at a caller-defined identity and scope. Keep every
// origin. A conflict never resolves by majority or last-write-wins.
export function joinRecords(records) {
  list(records, 'records')
  const byKey = new Map()
  const columns = new Set()
  const sources = new Set()
  let repeats = 0
  for (const [i,record] of records.entries()) {
    const path = 'records[' + i + ']'
    object(record, path, ['key','source','at','values'])
    const {key,source,at,values} = record
    name(key, path + '.key')
    name(source, path + '.source')
    if (at !== undefined) scalar(at, path + '.at')
    sources.add(source)
    if (!byKey.has(key)) byKey.set(key, new Map())
    const cells = byKey.get(key)
    for (const k of fields(values, path + '.values')) {
      columns.add(k)
      if (!cells.has(k)) cells.set(k, new Map())
      const claims = cells.get(k)
      const value = values[k]
      if (claims.has(value)) repeats++
      else claims.set(value, [])
      claims.get(value).push(at === undefined ? {source} : {source, at})
    }
  }

  const joined = [], conflicts = []
  let partial = 0
  for (const [key, cells] of byKey) {
    if (cells.size < columns.size) partial++
    const values = [], origins = []
    for (const [field, claims] of cells) {
      if (claims.size > 1) {
        conflicts.push({key, field, claims: [...claims].map(([value,from]) => ({value, origins:from}))})
        continue
      }
      const [[value, from]] = claims
      values.push([field, value])
      origins.push([field, from])
    }
    if (values.length === cells.size) {
      joined.push({key, values:Object.fromEntries(values), origins:Object.fromEntries(origins)})
    }
  }
  const coverage = {reports:records.length, keys:byKey.size, partial, repeats,
    fields:[...columns], sources:[...sources]}
  return {coverage, conflicts, joined}
}

// A single admissible tuple must match all known fields on a key.
// Distinct keys can complete independently within one fixed model.
function fits(rows, record, keys) {
  return rows.some(row => keys.every(k => row[k] === record.values[k]))
}

function witness(rows, record, keys) {
  // Deletion yields an irreducible witness, not necessarily the smallest one.
  let needed = keys
  for (const field of keys) {
    const rest = needed.filter(k => k !== field)
    if (!fits(rows, record, rest)) needed = rest
  }
  const pick = obj => Object.fromEntries(needed.map(k => [k, obj[k]]))
  return {key:record.key, values:pick(record.values), origins:pick(record.origins)}
}

function uniqueSource(origins) {
  const source = origins[0].source
  return origins.every(o => o.source === source) ? source : undefined
}

function audit(model, records, readings) {
  let count = 0, example, restores
  function reject(sources) {
    count++
    restores = restores === undefined ? sources : sources.filter(s => restores.includes(s))
  }
  for (const {key:test, values, origins} of readings) {
    const predicted = model.predicts[test]
    if (values.value === predicted) continue
    example ??= {test, observed:values.value, predicted, origins:origins.value}
    const source = uniqueSource(origins.value)
    reject(source === undefined ? [] : [source])
  }
  for (const record of records) {
    const keys = Object.keys(record.values)
    if (fits(model.rows, record, keys)) continue
    example ??= witness(model.rows, record, keys)
    // Only a source that can repair *every* mismatch could restore this model.
    const owners = new Map(keys.map(k => [k, uniqueSource(record.origins[k])]))
    const candidates = restores ?? [...new Set(owners.values())]
    reject(candidates.filter(source => source !== undefined &&
      fits(model.rows, record, keys.filter(k => owners.get(k) !== source))))
  }
  if (count) return {id:model.id, action:model.action, count, witness:example, restores}
}

function validateRows(models, observed) {
  const expected = new Set(observed)
  for (const {id, rows = []} of models) {
    list(rows, id + '.rows')
    requireThat(!observed.length || rows.length, id + ' needs allowed rows for observed records')
    for (const [i, row] of rows.entries()) {
      const path = id + '.rows[' + i + ']'
      for (const k of fields(row, path)) expected.add(k)
      for (const k of observed) {
        requireThat(Object.hasOwn(row,k), path + ' lacks observed field ' + k)
      }
    }
  }
  return [...expected]
}

function assess(study) {
  validate(study)
  const {records = [], readings = [], models, objective = 'worst'} = study
  const evidence = joinRecords(records)
  const outcomes = joinRecords(readings.map(({test, source, at, value}) =>
    ({key:test, source, at, values:{value}})))
  const report = {
    objective, coverage:evidence.coverage,
    readings:outcomes.joined.map(r => ({test:r.key,value:r.values.value,origins:r.origins.value}))
  }
  if (study.question !== undefined) report.question = study.question
  if (study.assumptions !== undefined) report.assumptions = study.assumptions
  if (study.unit !== undefined) report.unit = study.unit
  if (study.subsetOf !== undefined) report.subsetOf = study.subsetOf
  const conflicts = [...evidence.conflicts,
    ...outcomes.conflicts.map(c => ({test:c.key, claims:c.claims}))]
  if (conflicts.length) return {report:{...report, status:'conflict', conflicts}}

  const expected = validateRows(models, evidence.coverage.fields)
  if (expected.length > evidence.coverage.fields.length) {
    report.coverage.unobserved = expected.filter(k => !evidence.coverage.fields.includes(k))
    report.coverage.partial = evidence.joined.length
  }
  const live = [], rejected = []
  for (const model of models) {
    const mismatch = audit(model, evidence.joined, outcomes.joined)
    if (mismatch) rejected.push(mismatch)
    else live.push(model)
  }
  report.rejected = rejected
  report.live = live.map(({id, action}) => ({id,action}))
  report.actions = [...new Set(live.map(m => m.action))]
  return {report, live, joined:evidence.joined, outcomes:outcomes.joined}
}

export function analyze(study, {inspect = []} = {}) {
  const {report, live, joined} = assess(study)
  if (report.conflicts) return report
  if (!live.length) return {...report, status:'no-match'}

  list(inspect, 'inspect')
  if (inspect.length) report.inspected = inspect.map(key => {
    const record = joined.find(r => r.key === key)
    requireThat(record, 'Unknown record to inspect ' + key)
    const fields = Object.keys(record.values)
    return {...record, compatible:live.map(m => ({
      id:m.id, rows:m.rows.filter(row => fields.every(k => row[k] === record.values[k]))
    }))}
  })
  const used = new Set(report.readings.map(r => r.test))
  const tests = study.tests ?? []
  const opened = new Set(tests.filter(t => used.has(t.id) && t.group !== undefined).map(t => t.group))
  return {...report, ...design(live, tests.filter(t => !used.has(t.id)), report.objective, opened)}
}

// A witness is sufficient until its sole source disappears. For each such
// loss, keep a second contradiction if the full data still exclude the model.
// Adding valid facts back can only remove spurious survivors.
export function makePacket(study) {
  const {report, joined, outcomes} = assess(study)
  requireThat(!report.conflicts, 'Resolve conflicting records before making a packet')
  const models = new Map(study.models.map(m => [m.id,m]))
  const needed = new Map()
  function keep(w) {
    if (!w.key) return // Recorded test outcomes are always carried intact.
    if (!needed.has(w.key)) needed.set(w.key, new Set())
    for (const k of Object.keys(w.values)) needed.get(w.key).add(k)
  }
  function select() {
    const records = []
    for (const r of study.records ?? []) {
      const selected = needed.get(r.key)
      if (!selected) continue
      const pairs = Object.entries(r.values).filter(([field]) => selected.has(field))
      if (pairs.length) records.push({...r, values:Object.fromEntries(pairs)})
    }
    return {...study, records, subsetOf:study.subsetOf ?? report.coverage.reports,
      originalSources:study.originalSources ?? report.coverage.sources}
  }
  for (const r of report.rejected) keep(r.witness)
  const original = new Map(report.rejected.map(r => [r.id,r.restores]))
  for (const {id, restores} of assess(select()).report.rejected) {
    const model = models.get(id)
    for (const source of restores) {
      if (original.get(id).includes(source)) continue
      for (const record of joined) {
        const keys = Object.keys(record.values).filter(k => uniqueSource(record.origins[k]) !== source)
        if (!fits(model.rows, record, keys)) {
          keep(witness(model.rows, record, keys))
          break
        }
      }
    }
  }
  // Several witnesses can cover the same exclusion. Try deleting redundant
  // fields on small packets. Hold all origins of a field together.
  const selected = select()
  const facts = [...needed].flatMap(([key,fields]) => [...fields].map(k => [key,k]))
  const tuples = report.rejected.reduce((n,r) => n + (models.get(r.id).rows?.length ?? 0), 0)
  if (facts.length * selected.records.length * tuples <= 2_000_000) {
    for (const [key,field] of facts) {
      needed.get(key).delete(field)
      const partial = joinRecords(select().records).joined
      const preserves = report.rejected.every(r => {
        const remaining = audit(models.get(r.id), partial, outcomes)
        return remaining && remaining.restores.length === r.restores.length
      })
      if (!preserves) needed.get(key).add(field)
    }
  }
  const packet = select()
  const signature = result => JSON.stringify(result.rejected.map(r => [r.id,[...r.restores].sort()]))
  if (signature(assess(packet).report) !== signature(report)) {
    throw new Error('Packet changed the surviving models under a source omission')
  }
  return packet
}
