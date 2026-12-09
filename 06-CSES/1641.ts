const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]
let target = input[I++]

let arr: [number, number][] = [] // 0: for the number, 1: for its origional position

for (let i = 0; i < n; i++) {
	let num = input[I++]
	arr.push([num, i + 1])
}

arr.sort((a, b) => a[0] - b[0])

for (let i = 0; i < n - 2; i++) {
	let l = i + 1
	let r = n - 1

	while (l < r) {
		let total = arr[i]![0]! + arr[l]![0]! + arr[r]![0]!

		if (total === target) {
			console.log(arr[i]![1]!, arr[l]![1]!, arr[r]![1]!)
			process.exit(0)
		} else if (total > target) r--
		else l++
	}
}

console.log('IMPOSSIBLE')
