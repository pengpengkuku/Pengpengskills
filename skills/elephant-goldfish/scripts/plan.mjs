// Deterministic checks with fixed or first-use prices. Minimize the whole
// adaptive policy, stopping as soon as all remaining actions agree.
const MAX_DEPTH = 64
const MAX_WORK = 2_000_000

function groupBy(items, key) {
  const groups = new Map()
  for (const item of items) {
    const k = key(item)
    if (!groups.has(k)) groups.set(k, [])
    groups.get(k).push(item)
  }
  return groups
}

// Profiles with the same full signature cannot be separated. Where a unique
// action is impossible, target the action set obtainable with *all* checks.
function signatures(models, tests) {
  const groups = groupBy(models, m => JSON.stringify(tests.map(t => m.predicts[t.id])))
  return [...groups.values()].map((members, index) => {
    const actions = [...new Set(members.map(m => m.action))]
    return {
      index, actions, ids: members.map(m => m.id),
      label: JSON.stringify(actions.map(a => JSON.stringify(a)).sort()),
      predicts: members[0].predicts,
      weight: members.reduce((s,m) => s + (m.weight ?? 0), 0)
    }
  })
}

function leaf(groups) {
  return {
    actions: groups[0].actions,
    models: groups.flatMap(g => g.ids)
  }
}

function materialize(solution) {
  if (!solution.test) return leaf(solution.groups)
  const {test, branches} = solution
  return {
    test: test.id, cost: test.cost,
    branches: branches.map(({value, next}) => ({value, then: materialize(next)}))
  }
}

// Flatten the computed branches for a recipient who needs the conditions,
// action and total together. An unresolved leaf retains *all* its actions.
export function decisionPaths(plan, {stepCosts = false} = {}) {
  const paths = []
  function visit(node, checks, cost) {
    if (!node.test) {
      paths.push({checks, cost, actions:node.actions, models:node.models})
      return
    }
    for (const {value, then} of node.branches) {
      const step = {test:node.test, value}
      if (stepCosts) step.cost = node.cost
      visit(then, [...checks, step], cost + node.cost)
    }
  }
  visit(plan, [], 0)
  return paths
}

function totals(option, mass) {
  const result = {worstCost: option.worst}
  if (mass) result.meanCost = option.weighted / mass
  return result
}

// A check that reveals nothing can still unlock a better price. Delay it
// until just before the first informative check in that group. It can help
// only if their combined price beats doing the informative check directly.
function usefulSetups(tests) {
  const setups = new Set()
  for (const group of groupBy(tests.filter(t => t.group !== undefined), t => t.group).values()) {
    const saving = group.reduce((best,t) => Math.max(best,t.cost-t.nextCost),0)
    for (const t of group) if (t.cost < saving) setups.add(t)
  }
  return setups
}

export function design(models, tests, objective, initial = new Set()) {
  const actions = [...new Set(models.map(m => m.action))]
  const mass = models.reduce((s,m) => s + (m.weight ?? 0), 0)
  if (actions.length === 1) {
    return {status: 'decided', ...totals({worst: 0, weighted: 0}, mass),
      plan: {actions, models: models.map(m => m.id)}}
  }
  const groups = signatures(models, tests)
  const ties = groups.filter(g => g.actions.length > 1)
    .map(g => ({models:g.ids, actions:g.actions}))
  const status = ties.length ? 'indistinguishable' : 'plan'
  const limited = {status:'limit', ties}
  let remaining = MAX_WORK
  const memo = new Map()
  const first = []
  const setups = usefulSetups(tests)

  function better(a, b) {
    if (!b) return true
    if (objective === 'mean' && a.weighted !== b.weighted) return a.weighted < b.weighted
    if (a.worst !== b.worst) return a.worst < b.worst
    return a.test.cost < b.test.cost
  }

  function solve(active, opened, depth) {
    const key = active.map(g => g.index).join(',') + '|' + JSON.stringify([...opened].sort())
    if (memo.has(key)) return memo.get(key)
    if (active.every(g => g.label === active[0].label)) {
      return {groups: active, worst: 0, weighted: 0}
    }
    if (depth >= MAX_DEPTH) return null

    const weight = active.reduce((s,g) => s + g.weight, 0)
    let best
    for (const test of tests) {
      remaining -= active.length
      if (remaining < 0) return null
      const parts = groupBy(active, g => g.predicts[test.id])
      const paid = opened.has(test.group)
      if (parts.size === 1 && (paid || !setups.has(test))) continue
      const price = paid ? test.nextCost : test.cost
      const after = paid || test.group === undefined ? opened : new Set(opened).add(test.group)
      const candidate = {test:{id:test.id,cost:price}, worst:0, weighted:weight * price, branches:[]}
      for (const [value, part] of parts) {
        const next = solve(part, after, depth + 1)
        if (!next) return null
        candidate.worst = Math.max(candidate.worst, price + next.worst)
        candidate.weighted += next.weighted
        candidate.branches.push({value, next})
      }
      if (active === groups) first.push({test:test.id, ...totals(candidate, mass)})
      if (better(candidate, best)) best = candidate
    }
    memo.set(key, best)
    return best
  }

  const result = solve(groups, initial, 0)
  if (!result) return limited
  return {status, ties, ...totals(result, mass), first, plan:materialize(result)}
}
