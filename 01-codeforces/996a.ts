const fs = require('fs')
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

let n = input[I++]

let ans = 0

while (n >= 100) {
  ans += Math.trunc(n / 100)
  n %= 100
}
while (n >= 20) {
  ans += Math.trunc(n / 20)
  n %= 20
}
while (n >= 10) {
  ans += Math.trunc(n / 10)
  n %= 10
}
while (n >= 5) {
  ans += Math.trunc(n / 5)
  n %= 5
}
while (n >= 1) {
  ans += Math.trunc(n / 1)
  n %= 1
}

console.log(ans)
