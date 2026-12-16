const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)

let n = Number(input[I++])

let l = -2e9
let r = 2e9

while (n--) {
  let s = input[I++]
  let x = Number(input[I++])
  let ans = input[I++]

  if (s === '>=' && ans === 'Y') l = Math.max(l, x)
  else if (s === '>' && ans === 'Y') l = Math.max(l, x + 1)
  else if (s === '>=' && ans === 'N') r = Math.min(r, x - 1)
  else if (s === '>' && ans === 'N') r = Math.min(r, x)
  else if (s === '<=' && ans === 'Y') r = Math.min(r, x)
  else if (s === '<' && ans === 'Y') r = Math.min(r, x - 1)
  else if (s === '<=' && ans === 'N') l = Math.max(l, x + 1)
  else l = Math.max(l, x)
}

if (l <= r) console.log(l)
else console.log('Impossible')
