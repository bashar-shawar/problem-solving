const fs = require('fs')
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

let n = input[I++]
let arr: number[][] = Array.from({ length: n }, () =>
  Array.from({ length: 2 }, () => 0),
)

for (let i = 0; i < n; i++) {
  let x = input[I++]
  let y = input[I++]

  arr[i] = [x, y]
}

let graph: number[][] = Array.from({ length: n }, () => [])

for (let i = 0; i < n; i++) {
  for (let j = i + 1; j < n; j++) {
    if (arr[i]![0] === arr[j]![0] || arr[i]![1] === arr[j]![1]) {
      graph[i]?.push(j)
      graph[j]?.push(i)
    }
  }
}

let stk: number[] = []
let visited: Set<number> = new Set<number>()

function dfs(start: number) {
  stk.push(start)
  visited.add(start)

  while (stk.length !== 0) {
    let node = stk.pop()

    for (let child of graph[node!]!) {
      if (!visited.has(child)) {
        visited.add(child)
        stk.push(child)
      }
    }
  }
}

let numOfComponents = 0
for (let i = 0; i < n; i++) {
  if (!visited.has(i)) {
    dfs(i)
    numOfComponents++
  }
}

console.log(numOfComponents - 1)
