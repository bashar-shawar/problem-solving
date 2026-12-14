// solution 1: two pointers
/* const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]

function getTriangularResult(k: number) {
  return (k * (k + 1)) / 2
}

let l = 1
let r = Math.floor(Math.sqrt(2 * n)) // there is no need to start from n

while (l <= r) {
  let t1 = getTriangularResult(l)
  let t2 = getTriangularResult(r)

  if (t1 + t2 > n) r--
  else if (t1 + t2 < n) l++
  else {
    console.log('YES')
    process.exit(0)
  }
}

console.log('NO')
*/

// solution 2: binary search
const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let n = input[I++]

function getTriangularResult(k: number) {
  return (k * (k + 1)) / 2 // no need for Math.trunc(), because the product of two consecutive integers is always even
}

for (let i = 1; i < Math.trunc(Math.sqrt(n * 2)); i++) {
  let t1 = getTriangularResult(i)

  let l = i
  let r = Math.trunc(Math.sqrt(n * 2))

  while (l <= r) {
    let mid = l + Math.trunc((r - l) / 2)
    let t2 = getTriangularResult(mid)

    if (t1 + t2 < n) l = mid + 1
    else if (t1 + t2 > n) r = mid - 1
    else {
      console.log('YES')
      process.exit(0)
    }
  }
}

console.log('NO')
