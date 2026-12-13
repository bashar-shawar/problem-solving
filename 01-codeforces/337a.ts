const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let m = input[I++]

let arr = Array(m).fill(0)
for (let i = 0; i < m; i++) arr[i] = input[I++]

arr.sort((a, b) => a - b)

let l = 0
let mn = Infinity

for (let r = n - 1; r < m; r++, l++) {
  let curr = arr[r] - arr[l]
  if (curr < mn) mn = curr
}

console.log(mn)
