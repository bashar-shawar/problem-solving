const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let t = input[I++]
while (t--) {
  let n = input[I++]
  let k = input[I++]

  let l = 1
  let r = 1e10

  while (l < r) {
    let mid = l + Math.trunc((r - l) / 2)

    let numOfDivisible = Math.trunc(mid / n)
    let numOfNotDivisible = mid - numOfDivisible

    if (k > numOfNotDivisible) {
      l = mid + 1
    } else if (k <= numOfNotDivisible) {
      r = mid
    }
  }

  console.log(l)
}
