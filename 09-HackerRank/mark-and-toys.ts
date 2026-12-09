const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let k = input[I++]
let arr = Array(n).fill(0)

for (let i = 0; i < n; i++) arr[i] = input[I++]

arr.sort((a, b) => a - b)

let ans = 0
for (let i = 0; i < n; i++) {
	if (arr[i] <= k) {
		ans++
		k -= arr[i]
	} else {
		console.log(ans)
		process.exit(0)
	}
}
console.log(ans)
