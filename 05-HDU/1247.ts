const fs = require('fs')

const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)
let I = 0

let st = new Set<string>()

// O(n)
while (I < input.length) {
	st.add(input[I++])
}

for (let str of st) /* O(n) */ {
	let l = str.length
	for (let i = 1; i < l; i++) /* O(l) */ {
		let p1 = str.slice(0, i) // O(l)
		let p2 = str.slice(i)

		if (st.has(p1) && st.has(p2)) /* O(l) */ {
			console.log(str)
			break
		}
	}
}

// total: O(n + n * (l * (l + l))) = O(n * l^2)
