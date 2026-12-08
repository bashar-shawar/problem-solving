const fs = require('fs')

const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

let t = input[I++]

while (t--) {
	let n = input[I++]
	let k = input[I++]

	let doesContainZero = false
	let arr = Array(n).fill(0)
	for (let i = 0; i < n; i++) {
		arr[i] = input[I++]
		if (arr[i] === 0) {
			doesContainZero = true
		}
	}

	arr.sort((a, b) => a - b)

	for (let i = 0; i < n; i++) {
		if (arr[i] < 0 && k > 0) {
			arr[i] *= -1
			k--
		}
	}

	if (k % 2 === 1 && !doesContainZero) {
		let mn = Infinity
		let mnIdx = -1

		for (let i = 0; i < n; i++) {
			if (arr[i] < mn) {
				mn = arr[i]
				mnIdx = i
			}
		}

		arr[mnIdx] *= -1
	}

	let sum = 0
	for (let i = 0; i < n; i++) {
		sum += arr[i]
	}
	console.log(sum)
}
