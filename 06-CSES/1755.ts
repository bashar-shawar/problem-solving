const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)

let str: string = input[I++]

let freq = new Map<string, number>()
let oddFreqsCounter = 0

for (let ch of str) {
	let frq = (freq.get(ch) ?? 0) + 1
	freq.set(ch, frq)

	if (frq % 2 === 1) {
		oddFreqsCounter++
	} else {
		oddFreqsCounter--
	}
}

if (oddFreqsCounter > 1) {
	console.log('NO SOLUTION')
	process.exit(0)
}

let ans: string[] = Array(str.length)
let l = 0
let r = str.length - 1

let oddChar = ''
let oddCharFrq = 0

for (let [ch, frq] of freq) {
	if (frq % 2 === 1) {
		oddChar = ch
		oddCharFrq = frq
		continue
	}

	for (let i = 0; i !== frq / 2; i++, l++) {
		ans[l] = ch
	}

	for (let i = 0; i !== frq / 2; i++, r--) {
		ans[r] = ch
	}
}

if (oddCharFrq > 0) {
	for (let i = 0; i < oddCharFrq; i++, l++) {
		ans[l] = oddChar
	}
}

console.log(ans.join(''))
