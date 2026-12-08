const fs = require('fs')

let I = 0
const inp = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)

while (true) {
	let n = Number(inp[I++])
	if (n === 0) break

	let mp = new Map<string, number>()

	let mxFreq = 0
	let mxBallon = ''

	for (let i = 0; i < n; i++) {
		let ballon = inp[I++]
		let freq = (mp.get(ballon) ?? 0) + 1

		mp.set(ballon, freq)

		if (freq > mxFreq) {
			mxFreq = mp.get(ballon)!
			mxBallon = ballon
		}
	}

	console.log(mxBallon)
}
