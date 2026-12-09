const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let arr = Array(n).fill(0)

for (let i = 0; i < n; i++) {
	arr[i] = input[I++]
	if (i !== 0) {
		arr[i] += arr[i - 1]
	}
}

let q = input[I++]
while (q--) {
	let l = input[I++]
	let r = input[I++]

	if (l === 0) console.log(arr[r])
	else console.log(arr[r] - arr[l - 1])
}
