const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let t = input[I++]
while (t--) {
	let n = input[I++]

	let freq = new Map()
	for (let i = 0; i < n; i++) {
		let num = input[I++]
		freq.set(num, (freq.get(num) ?? 0) + 1)
	}

	let can = true
	for (let num = 1; num <= n; num++) {
		if ((freq.get(num) ?? 0) === 1) {
			can = false
			break
		}

		if ((freq.get(num) ?? 0) >= 2) {
			freq.set(num + 1, (freq.get(num + 1) ?? 0) + freq.get(num) - 2)
		}
	}

	if (can) console.log('YES')
	else console.log('NO')
}
