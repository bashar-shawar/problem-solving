const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let t = input[I++]
while (t--) {
  let n = input[I++]
  let k = input[I++]

  let arr = Array(n).fill(0)
  for (let i = 0; i < n; i++) arr[i] = input[I++]

  let l = 0
  let r = n - 1

  while (l < r) {
    while (arr[l] > 0 && k > 0) {
      arr[l]--
      arr[r]++
      k--
    }

    l++
  }

  for (let num of arr) process.stdout.write(num + ' ')
  console.log()
}
