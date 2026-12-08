const fs = require('fs')

const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

let n = input[I++]
let arr = Array(n).fill(0)

for (let i = 0; i < n; i++) {
	arr[i] = input[I++]
}

let arrs = [...arr].sort((a, b) => a - b)

for (let i = 1; i < n; i++) {
	arr[i] += arr[i - 1]
	arrs[i] += arrs[i - 1]
}

let q = input[I++]
while (q--) {
	let t = input[I++]
	let l = input[I++] - 1
	let r = input[I++] - 1

	if (t === 1) // normla
	{
		if (l === 0) console.log(arr[r])
		else console.log(arr[r] - arr[l - 1])
	} else // sorted
	{
		if (l === 0) console.log(arrs[r])
		else console.log(arrs[r] - arrs[l - 1])
	}
}
