const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let t = input[I++]
while (t--) {
	let n = input[I++]

	let odds = []
	let sum = 0

	for (let i = 0; i < n; i++) {
		let num = input[I++]
		if (num % 2 === 0) sum += num
		else odds.push(num)
	}

	if (odds.length === 0) {
		console.log(0)
		continue
	}

	odds.sort((a, b) => b - a)

	let l = 0
	let r = odds.length - 1
	let turn = true

	while (l <= r) {
		if (turn) {
			sum += odds[l]
			l++
		} else {
			r--
		}
		turn = !turn
	}

	console.log(sum)
}
