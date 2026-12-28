const fs = require('fs')
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)
let I = 0

let t = input[I++]
while (t--) {
  let n = input[I++]
  let x = input[I++]

  let arr = Array(n).fill(0)
  for (let i = 0; i < n; i++) arr[i] = input[I++]

  arr.sort((a, b) => b - a)

  let ans = 0
  let numOfPeopleInTheCurrentTeam = 0

  for (let i = 0; i < n; i++) {
    numOfPeopleInTheCurrentTeam++

    if (arr[i] * numOfPeopleInTheCurrentTeam >= x) {
      ans++
      numOfPeopleInTheCurrentTeam = 0
    }
  }

  console.log(ans)
}
