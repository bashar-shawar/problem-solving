const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let t = input[I++]
while (t--) {
	let n = input[I++]
	let arr = Array(n).fill(0)
	for (let i = 0; i < n; i++) arr[i] = input[I++]

	arr.sort((a, b) => a - b)

	let mx = 0
	let l = 0

	for (let r = 0; r < n; r++) {
		while (arr[r] - arr[l] > 1) l++

		mx = Math.max(mx, r - l + 1)
	}

	console.log(mx)
}
