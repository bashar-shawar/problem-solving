const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)

let str: string = input[I++]
let n = str.length
let arr = Array(n).fill(0)

for (let i = 0; i < n - 1; i++) {
	if (str[i] === str[i + 1]) arr[i] = 1
}

for (let i = 1; i < n; i++) {
	arr[i] += arr[i - 1]
}

let m = input[I++]
while (m--) {
	let l = input[I++] - 1
	let r = input[I++] - 2

	if (l === 0) console.log(arr[r])
	else console.log(arr[r] - arr[l - 1])
}
