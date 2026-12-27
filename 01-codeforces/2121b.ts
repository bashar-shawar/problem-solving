const fs = require('fs')
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)
let I = 0

let t = Number(input[I++])
while (t--) {
  let n = Number(input[I++])
  let s: string = input[I++]

  let found = false
  for (let i = 1; i < n - 1; i++) {
    if (s.indexOf(s[i]) !== i || s.lastIndexOf(s[i]) !== i) {
      console.log('yes')
      found = true
      break
    }
  }

  if (found) continue

  console.log('no')
}
