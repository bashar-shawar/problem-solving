const fs = require('fs')

const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

let n = input[I++]
let mp = new Map<number, number>()

while (n--) {
	let a = input[I++]
	mp.set(a, (mp.get(a) ?? 0) + 1)
}

let ans = 0
for (let [a, frq] of mp) {
	if (a > frq) {
		ans += frq
	} else {
		ans += frq - a
	}
}

console.log(ans)
