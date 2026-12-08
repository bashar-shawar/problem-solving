const fs = require('fs')

let I = 0
const inp = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)

let str: string = inp[I++]
let n = str.length

let mxLen = 0

for (let i = 0; i < n; i++) {
	for (let j = i + 1; j < n; j++) {
		let subStr = str.slice(i, j)

		if (str.indexOf(subStr, i + 1) != -1) {
			mxLen = Math.max(mxLen, subStr.length)
		}
	}
}

console.log(mxLen)
