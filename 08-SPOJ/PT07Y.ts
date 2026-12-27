const fs = require('fs')
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

const n = input[I++]
const m = input[I++]

if (m !== n - 1) {
  console.log('NO')
  process.exit(0)
}

const adjList: number[][] = Array.from({ length: n + 1 }, () => [])

for (let i = 0; i < m; i++) {
  const u = input[I++]
  const v = input[I++]

  adjList[u]?.push(v)
  adjList[v]?.push(u)
}

const stk = []
const visited = new Set()

stk.push(1)
visited.add(1)

while (stk.length > 0) {
  const node = stk.pop()

  for (const child of adjList[node!]!) {
    if (!visited.has(child)) {
      visited.add(child)
      stk.push(child)
    }
  }
}

console.log(visited.size === n ? 'YES' : 'NO')
