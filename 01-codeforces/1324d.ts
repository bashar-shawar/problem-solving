const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]

let c = Array(n).fill(0)

for (let i = 0; i < n; i++) c[i] = input[I++]
for (let i = 0; i < n; i++) c[i] -= input[I++]

c.sort((a, b) => a - b)

let ans = 0
let l = 0
let r = n - 1

while (l < r) {
  if (c[r] + c[l] > 0) {
    ans += r - l
    r--
  } else {
    l++
  }
}

console.log(ans)
