const fs = require('fs')

const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

let n = input[I++]
let arr: number[] = []

for (let i = 0; i < n; i++) arr.push(input[I++])

function isSorted(arr: number[], l: number, r: number) {
	for (let i = l + 1; i < r; i++) {
		if (arr[i]! < arr[i - 1]!) return false
	}
	return true
}

function solve(arr: number[], l: number, r: number): number /* [l, r) */ {
	if (isSorted(arr, l, r)) {
		return r - l
	}

	let mid = l + (r - l) / 2

	return Math.max(solve(arr, l, mid), solve(arr, mid, r))
}

console.log(solve(arr, 0, n))
