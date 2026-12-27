// I really enjoyed solving this problem
const fs = require('fs')
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)
let I = 0

const knightMoves = [
  [2, 1],
  [2, -1],
  [-2, 1],
  [-2, -1],
  [1, 2],
  [-1, 2],
  [1, -2],
  [-1, -2],
]

function bfs(start: string, to: string) {
  let que: [string, number][] = []
  let visited = new Set<string>()

  que.push([start, 0])
  visited.add(start)
  let head = 0

  while (head < que.length) {
    const [pos, level] = que[head++]!
    const x = pos![0]!
    const y = pos![1]!

    if (pos === to) return level

    for (let [dx, dy] of knightMoves) {
      let xx = String.fromCharCode(x?.charCodeAt(0)! + dx!)
      let yy = Number(y) + dy!

      if (
        xx >= 'a' &&
        xx <= 'h' &&
        yy >= 1 &&
        yy <= 8 &&
        !visited.has(`${xx}${yy}`)
      ) {
        que.push([`${xx}${yy}`, level + 1])
        visited.add(`${xx}${yy}`)
      }
    }
  }
}

while (input[I] !== undefined) {
  let from = input[I++]
  let to = input[I++]

  let ans = bfs(from, to)
  console.log(`To get ${from} to ${to} takes ${ans} knight moves.`)
}
