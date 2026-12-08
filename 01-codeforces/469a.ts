const fs = require('fs')

const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

let n = input[I++]

let st = new Set<number>()

let x = input[I++]
while (x--) {
	st.add(input[I++])
}

let y = input[I++]
while (y--) {
	st.add(input[I++])
}

console.log(st.size === n ? 'I become the guy.' : 'Oh, my keyboard!')
