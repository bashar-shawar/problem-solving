// super easy
const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let k = input[I++]

function getSum(v: number, k: number): number {
  let sum = v

  while (Math.trunc(v / k) > 0) {
    sum += Math.trunc(v / k)
    v = Math.trunc(v / k)
  }

  return sum
}

let l = 0
let r = 1e12

while (l < r) {
  let mid = l + Math.trunc((r - l) / 2)

  let sum = getSum(mid, k)

  if (sum < n) l = mid + 1
  else r = mid
}

console.log(l)
