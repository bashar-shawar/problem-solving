const fs = require('fs')

let I = 0
const inp = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = inp[I++]
let mp = new Map<number, number>()

for (let i = 1; i <= n; i++) {
	mp.set(inp[I++], i)
}

let rounds = 1 // at least there will be one round
for (let i = 2; i <= n; i++) {
	if (mp.get(i)! < mp.get(i - 1)!) rounds++
}

console.log(rounds)
