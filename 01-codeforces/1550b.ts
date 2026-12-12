const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)

let t = Number(input[I++])
while (t--) {
	let n = Number(input[I++])
	let a = Number(input[I++])
	let b = Number(input[I++])

	let s: string = input[I++]

	if (b >= 0) {
		console.log(n * (a + b))
		continue
	}

	let zCnt = s[0] === '0' ? 1 : 0
	let oCnt = s[0] === '1' ? 1 : 0

	for (let i = 1; i < s.length; i++) {
		if (s[i] === '0' && s[i - 1] === '0') continue
		else if (s[i] === '0' && s[i - 1] === '1') zCnt++
		else if (s[i] === '1' && s[i - 1] === '1') continue
		else oCnt++
	}

	console.log(n * a + b * (Math.min(zCnt, oCnt) + 1))
}
