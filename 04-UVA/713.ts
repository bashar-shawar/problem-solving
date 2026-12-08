// the implementation is CORRECT, yet UVA does not support solutions in typescript/javascript
const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)

let n = Number(input[I++])

while (n--) {
	let n1 = input[I++]
	let n2 = input[I++]

	n1 = Number(n1.split('').reverse().join(''))
	n2 = Number(n2.split('').reverse().join(''))

	let res = n1 + n2

	res = String(res)
	res = Number(res.split('').reverse().join(''))

	console.log(res)
}
