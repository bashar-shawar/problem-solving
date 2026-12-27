const fs = require('fs')
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

const n = input[I++]
const m = input[I++]
const k = input[I++]
const c = input[I++]

const adjList: number[][] = Array.from({ length: n + 1 }, () => [])

for (let i = 0; i < m; i++) {
  const u = input[I++]
  const v = input[I++]

  adjList[u]?.push(v)
  adjList[v]?.push(u)
}

const que: [number, number][] = []
const visited = new Set()

que.push([c, 0])
visited.add(c)
let head = 0

while (head < que.length) {
  const [node, level] = que[head++]!

  for (const child of adjList[node!]!) {
    if (!visited.has(child) && level + 1 <= k) {
      visited.add(child)
      que.push([child, level + 1])
    }
  }
}

console.log(visited.size)
