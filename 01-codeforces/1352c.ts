// this solution is O(t * log r), where r is the upper bound of the search (1e10)

/* const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let t = input[I++]
while (t--) {
  let n = input[I++]
  let k = input[I++]

  let l = 1
  let r = 1e10

  while (l < r) {
    let mid = l + Math.trunc((r - l) / 2)

    let numOfDivisible = Math.trunc(mid / n)
    let numOfNotDivisible = mid - numOfDivisible

    if (k > numOfNotDivisible) {
      l = mid + 1
    } else if (k <= numOfNotDivisible) {
      r = mid
    }
  }

  console.log(l)
}
*/

// this is a better solution, O(t) only
const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let t = input[I++]
while (t--) {
  let n = input[I++]
  let k = input[I++]

  // assuming n = 3, the first group is [1, 2, 3]
  // note that [1, 2] are not divisible by 3
  // so each group has (n - 1) valid numbers
  let numOfValidNumbersOfEachGroup = n - 1

  // k - 1 so that the last valid number of a group
  // is not counted as if that group was already skipped
  let numOfSkippedGroups = Math.trunc((k - 1) / numOfValidNumbersOfEachGroup)

  console.log(k + numOfSkippedGroups)
}
