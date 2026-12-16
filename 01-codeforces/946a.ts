const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let arr: number[] = input.slice(1)

let B = 0
let C = 0

for (let num of arr) {
  if (num >= 1) B += num
  else C += num
}

console.log(B - C)
