const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let arr: number[] = input.slice(1)

arr.sort((a, b) => a - b)

let ans = 0
for (let i = 1; i <= n; i++) {
  if (arr[i - 1]! < 0) ans += Math.abs(i + -arr[i - 1]!)
  else ans += Math.abs(i + -arr[i - 1]!)
}

console.log(ans)
