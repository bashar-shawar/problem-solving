// super easy and straightforward
const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let m = input[I++]

let arr = Array(n).fill(0)
for (let i = 0; i < n; i++) arr[i] = input[I++]

arr.sort((a, b) => a - b)

while (m--) {
  let target = input[I++]

  let l = 0
  let r = n

  while (l < r) {
    let mid = l + Math.trunc((r - l) / 2)

    if (arr[mid] <= target) l = mid + 1
    else r = mid
  }

  process.stdout.write(l + ' ')
}
