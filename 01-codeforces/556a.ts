const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)

let n = Number(input[I++])
let str: string = input[I++]

let zCnt = 0
let oCnt = 0

for (let ch of str) {
	if (ch === '0') zCnt++
	else oCnt++
}

console.log(Math.abs(zCnt - oCnt))
