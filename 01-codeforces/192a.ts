const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]

function getTriangularResult(k: number) {
  return (k * (k + 1)) / 2
}

let l = 1
let r = Math.floor(Math.sqrt(2 * n)) // there is no need to start from n

while (l <= r) {
  let t1 = getTriangularResult(l)
  let t2 = getTriangularResult(r)

  if (t1 + t2 > n) r--
  else if (t1 + t2 < n) l++
  else {
    console.log('YES')
    process.exit(0)
  }
}

console.log('NO')
