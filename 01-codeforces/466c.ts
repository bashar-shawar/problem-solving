const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let arr = Array(n).fill(0)

let sum = 0
for (let i = 0; i < n; i++) {
  arr[i] = input[I++]
  sum += arr[i]
}

if (sum % 3 !== 0 || n < 3) {
  console.log(0)
  process.exit(0)
}

let k = sum / 3
let numOfKsTellNow = 0
let ans = 0
sum = 0

for (let i = 0; i < n - 1; i++) {
  sum += arr[i]

  if (sum === 2 * k) {
    ans += numOfKsTellNow
  }

  if (sum === k) {
    numOfKsTellNow++
  }
}

console.log(ans)
