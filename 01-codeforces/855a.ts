const fs = require('fs')

const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)
let I = 0

let n = Number(input[I++])
let st = new Set<string>()

while (n--) {
	let name = input[I++]
	if (st.has(name)) {
		console.log('YES')
	} else {
		console.log('NO')
		st.add(name)
	}
}
