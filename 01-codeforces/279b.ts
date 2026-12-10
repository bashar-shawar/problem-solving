import nodeDiagnostics_channel = require('node:diagnostics_channel')

const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let t = input[I++]

let arr: number[] = Array(n).fill(0)
for (let i = 0; i < n; i++) arr[i] = input[I++]

let l = 0
let mxBooks = 0
let sum = 0

for (let r = 0; r < n; r++) {
	sum += arr[r]!
	while (sum > t) {
		sum -= arr[l]!
		l++
	}
	mxBooks = Math.max(mxBooks, r - l + 1)
}

console.log(mxBooks)
