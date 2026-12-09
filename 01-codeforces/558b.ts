const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let arr = []
for (let i = 0; i < n; i++) arr.push(input[I++])

let mxFreq = 0
let freq = new Map<number, number[]>() // 0: frq, 1: left, 2: right

for (let i = 0; i < n; i++) {
	let num = arr[i]

	let newFreq
	let left
	let right

	if (freq.has(num)) {
		newFreq = freq.get(num)![0]! + 1
		left = freq.get(num)![1]!
		right = i
	} else {
		newFreq = 1
		left = i
		right = i
	}

	let toAdd: number[] = [newFreq, left, right]
	freq.set(num, toAdd)

	if (newFreq! > mxFreq) mxFreq = newFreq
}

let l = 0
let r = n - 1

for (let [num, data] of freq) {
	if (data[0] === mxFreq) {
		let newL = data[1]!
		let newR = data[2]!

		if (newR - newL < r - l) {
			l = newL
			r = newR
		}
	}
}
console.log(l + 1, r + 1)
