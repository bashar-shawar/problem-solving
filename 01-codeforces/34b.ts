const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let m = input[I++]

let arr: number[] = input.slice(2)

arr.sort((a, b) => a - b)

let sum = 0
for (let i = 0; i < m; i++) {
  if (arr[i]! < 0) sum += -arr[i]!
}

console.log(sum)
