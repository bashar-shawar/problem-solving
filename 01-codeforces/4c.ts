const fs = require('fs')

const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)
let I = 0

let n = Number(input[I++])
let freq = new Map<string, number>()

while (n--) {
	let username = input[I++]

	if (freq.has(username)) {
		let frq = freq.get(username)
		console.log(username + frq)
		freq.set(username, ++frq!)
	} else {
		console.log('OK')
		freq.set(username, 1)
	}
}
