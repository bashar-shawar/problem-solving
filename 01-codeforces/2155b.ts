const fs = require('fs')
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

let t = input[I++]

while (t--) {
  let n = input[I++]
  let k = input[I++]

  if (k === n * n - 1) {
    console.log('NO')
    continue
  }

  let grid: string[][] = Array.from({ length: n }, () =>
    Array.from({ length: n }, () => 'R'),
  )

  if (k === 0) {
    for (let i = 0; i < n; i++) {
      grid[i]![n - 1] = 'L'
    }

    console.log('YES')
    console.log(grid.map((row) => row.join('')).join('\n'))
    continue
  }

  for (let i = 0; i < n; i++) {
    grid[i]![n - 1] = 'D'
  }
  grid[n - 1]![n - 1] = 'L'

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (k > 0) {
        grid[i]![j] = 'U'
        k--
      }
    }
  }

  console.log('YES')
  console.log(grid.map((row) => row.join('')).join('\n'))
}
