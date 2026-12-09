const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let arr = Array(n).fill(0)

for (let i = 0; i < n; i++) {
	arr[i] = input[I++]
	if (i !== 0) arr[i] += arr[i - 1]
}

let m = input[I++]
while (m--) {
	let target = input[I++]

	let l = 0
	let r = n
	while (l < r) {
		let mid = l + Math.floor((r - l) / 2)
		if (arr[mid] === target) {
			l = mid
			break
		} else if (arr[mid] < target) l = mid + 1
		else r = mid
	}

	console.log(l + 1)
}
