const fs = require('fs')

let I = 0
const inp = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)

let str = inp[I++]
let arr: number[] = []

// or i can just use split('+')
for (let ch of str) {
	if (ch !== '+') arr.push(ch)
}

arr.sort()

console.log(arr.join('+'))
