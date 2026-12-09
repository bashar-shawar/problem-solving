const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)

let t = Number(input[I++])
while (t--) {
	let p = input[I++]
	let h = input[I++]

	let pFreq = new Map<string, number>()

	for (let ch of p) {
		pFreq.set(ch, (pFreq.get(ch) ?? 0) + 1)
	}

	let found = false

	for (let i = 0; i < h.length - p.length + 1; i++) {
		let exist = true

		let pFreqCopy = new Map(pFreq)

		for (let j = i; j < p.length + i; j++) {
			let ch = h[j]

			if (!pFreqCopy.has(ch)) {
				exist = false
				break
			} else {
				let newFrq = pFreqCopy.get(ch)! - 1

				if (newFrq === 0) {
					pFreqCopy.delete(ch)
				} else {
					pFreqCopy.set(ch, newFrq)
				}
			}
		}

		if (exist && pFreqCopy.size === 0) {
			console.log('YES')
			found = true
			break
		}
	}
	if (!found) {
		console.log('NO')
	}
}
