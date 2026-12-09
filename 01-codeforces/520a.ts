const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)

let n = Number(input[I++])
let str = input[I++]
let st = new Set()

for (let ch of str) {
	st.add(ch.toLowerCase())
}
console.log(st.size === 26 ? 'YES' : 'NO')
