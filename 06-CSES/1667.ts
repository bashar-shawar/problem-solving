const fs = require('fs')
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

const n = input[I++]
const m = input[I++]

const adjList: number[][] = Array.from({ length: n + 1 }, () => [])
const parentOf: number[] = Array(n + 1).fill(-1)

for (let i = 1; i <= m; i++) {
  const u = input[I++]
  const v = input[I++]

  adjList[u]?.push(v)
  adjList[v]?.push(u)
}

function bfs(start: number, que: number[], visited: Set<number>) {
  que.push(start)
  visited.add(start)

  let head = 0

  while (head < que.length) {
    const node = que[head++]

    for (const child of adjList[node!]!) {
      if (!visited.has(child)) {
        parentOf[child] = node!
        visited.add(child)
        que.push(child)
      }
    }
  }
}

const que: number[] = []
const visited: Set<number> = new Set()
bfs(1, que, visited)

if (!visited.has(n)) {
  console.log('IMPOSSIBLE')
  process.exit(0)
}

const ans = []
let node = n
while (parentOf[node] !== -1) {
  ans.push(node)
  node = parentOf[node]
}

ans.push(1)
ans.reverse()

console.log(ans.length)
console.log(ans.join(' '))
