const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let t = input[I++]
while (t--) {
  let n = input[I++]
  let arr = Array(n).fill(0)
  for (let i = 0; i < n; i++) arr[i] = input[I++]

  let mp = new Map() // num, idx
  let ans = Infinity

  for (let i = 0; i < n; i++) {
    let num = arr[i]
    if (mp.has(num)) {
      ans = Math.min(ans, i - mp.get(num) + 1)
    }
    mp.set(num, i)
  }

  console.log(ans === Infinity ? -1 : ans)
}
