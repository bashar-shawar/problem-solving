const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)

let s = input[0]
let ans = []
let foundFirstZero = false

for (let ch of s) {
  if (ch === '0' && !foundFirstZero) {
    foundFirstZero = true
    continue
  }

  ans.push(ch)
}

if (!foundFirstZero) ans = ans.slice(0, -1)

console.log(ans.join(''))
