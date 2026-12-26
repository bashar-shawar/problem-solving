const fs = require('fs')
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

let n = input[I++]
let m = input[I++]
let k = input[I++]
let c = input[I++]

const adjList: number[][] = Array.from({ length: n + 1 }, () => [])
for (let i = 0; i < m; i++) {
  const u = input[I++]
  const v = input[I++]

  adjList[u]!.push(v)
  adjList[v]!.push(u)
}

let start = c
let ans = 0

let que: number[][] = [[start, 0]]
let visited: Set<number> = new Set([start])
let head = 0

while (head < que.length) {
  let node: number = que[head]![0]!
  let level: number = que[head]![1]!
  head++

  ans++

  for (const child of adjList[node]!) {
    if (!visited.has(child) && level + 1 <= k) {
      visited.add(child)
      que.push([child, level + 1])
    }
  }
}

console.log(ans)
