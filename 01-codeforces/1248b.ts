const fs = require('fs')

const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

let n = input[I++]
let arr = Array(n).fill(0)
for (let i = 0; i < n; i++) {
	arr[i] = input[I++]
}

arr.sort((a, b) => a - b)

let i = 0n
let j = 0n
let half = Math.floor(n / 2)

for (let x = 0; x < half; x++) {
	i += BigInt(arr[x])
}
for (let x = half; x < n; x++) {
	j += BigInt(arr[x])
}

console.log((i * i + j * j).toString())
