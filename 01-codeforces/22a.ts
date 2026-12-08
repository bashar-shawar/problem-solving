const fs = require('fs')

const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

let n = input[I++]
let st = new Set<number>()

for (let i = 0; i < n; i++) {
	st.add(input[I++])
}

let arr: number[] = Array.from(st)
arr.sort((a, b) => a - b)

if (arr.length > 1) console.log(arr[1])
else console.log('NO')
