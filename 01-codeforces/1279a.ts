const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let t = input[I++]
while (t--) {
	let r = input[I++]
	let g = input[I++]
	let b = input[I++]

	let total = r + g + b
	let mx = Math.max(r, g, b)

	let sumOfSmallestTwo = total - mx

	if (mx > sumOfSmallestTwo + 1) console.log('No')
	else console.log('Yes')
}
