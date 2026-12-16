const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let m = input[I++]

let a = Array(n).fill(0)
for (let i = 0; i < n; i++) a[i] = input[I++]

let b = Array(m).fill(0)
for (let i = 0; i < m; i++) b[i] = input[I++]

a.sort((x, y) => x - y)
b.sort((x, y) => x - y)

let l = 0
let r = 0

let numOfUsedQuestions = 0
while (l < n && r < m) {
  if (a[l] <= b[r]) {
    l++
    r++
    numOfUsedQuestions++
  } else {
    r++
  }
}

console.log(n - numOfUsedQuestions)
