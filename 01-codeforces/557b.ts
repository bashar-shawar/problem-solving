const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let w = input[I++]

let arr = Array(n * 2).fill(0)

for (let i = 0; i < n * 2; i++) arr[i] = input[I++]

arr.sort((a, b) => a - b)

let girlsLeastCup = arr[0]
let boysLeastCup = arr[n]

let girlsCupVolume = Math.min(girlsLeastCup, boysLeastCup / 2, w / (n * 3))

console.log(3 * n * girlsCupVolume)
