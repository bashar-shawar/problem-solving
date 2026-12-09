const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let t = input[I++]
while (t--) {
	let n = input[I++]
	let ans = 0n

	for (let i = 1; i <= n; i++) ans += BigInt(i)

	for (let i = 0; i < n - 1; i++) ans -= BigInt(input[I++])

	console.log(ans.toString())
}
