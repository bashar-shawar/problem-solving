const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)

let n: string = input[I++]

if (n.length < 3 || (n.length === 3 && n <= '127')) console.log('byte')
else if (n.length < 5 || (n.length === 5 && n <= '32767')) console.log('short')
else if (n.length < 10 || (n.length === 10 && n <= '2147483647'))
	console.log('int')
else if (n.length < 19 || (n.length === 19 && n <= '9223372036854775807'))
	console.log('long')
else console.log('BigInteger')
