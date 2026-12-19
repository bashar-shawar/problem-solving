const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let t = input[I++]
while (t--) {
  let c1 = input[I++]
  let c2 = input[I++]
  let c3 = input[I++]

  let a1 = input[I++]
  let a2 = input[I++]
  let a3 = input[I++]
  let a4 = input[I++]
  let a5 = input[I++]

  if (a1 > c1 || a2 > c2 || a3 > c3) {
    console.log('NO')
    continue
  }

  let w1 = c1 - a1
  let w2 = c2 - a2
  let w3 = c3 - a3

  let remaining4 = Math.max(0, a4 - w1)
  let remaining5 = Math.max(0, a5 - w2)

  if (remaining4 + remaining5 <= w3) console.log('YES')
  else console.log('NO')
}
