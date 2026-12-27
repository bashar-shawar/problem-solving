const fs = require('fs')
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

const n = input[I++]
let arr = Array(n).fill(0)

for (let i = 0; i < n; i++) arr[i] = input[I++]

let s = 0
let d = 0

let l = 0
let r = n - 1

let isSerejaTurn = true

while (l <= r) {
  let add = 0
  if (arr[l] >= arr[r]) {
    add = arr[l]
    l++
  } else {
    add = arr[r]
    r--
  }

  if (isSerejaTurn) s += add
  else d += add

  isSerejaTurn = !isSerejaTurn
}

console.log(s, d)
