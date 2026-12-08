const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]

let sum1 = 0
let sum2 = 0
let sum3 = 0

for (let i = 0; i < n; i++) {
	sum1 += input[I++]
}
for (let i = 0; i < n - 1; i++) {
	sum2 += input[I++]
}
for (let i = 0; i < n - 2; i++) {
	sum3 += input[I++]
}

console.log(sum1 - sum2)
console.log(sum2 - sum3)
