const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let thomasSum = 0
let rank = 1

for (let i = 0; i < n; i++) {
	let sum = 0

	for (let j = 0; j < 4; j++) {
		sum += input[I++]
	}

	if (i === 0) {
		thomasSum = sum
	} else if (sum > thomasSum) {
		rank++
	}
}

console.log(rank)
