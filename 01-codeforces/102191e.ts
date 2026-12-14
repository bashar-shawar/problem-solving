// This solution resulted in a Time Limit Exceeded (TLE),
// the algorithm's time complexity is only O(n),
// but the true reason is because using strings as keys in the Set is expensive.
// Creating, hashing, and comparing strings introduces significant overhead.
const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/)

let n = Number(input[I++])
let s = input[I++]

let st = new Set<string>()

let curX = 0
let curY = 0
let xToBeRemoved = 0
let yToBeRemoved = 0

st.add(`${curX},${curY}`)

let l = 0
let ans = 0

for (let r = 0; r < n; r++) {
  if (s[r] === 'R') curX++
  else if (s[r] === 'L') curX--
  else if (s[r] === 'U') curY++
  else curY--

  while (st.has(`${curX},${curY}`)) {
    st.delete(`${xToBeRemoved},${yToBeRemoved}`)

    if (s[l] === 'R') xToBeRemoved++
    else if (s[l] === 'L') xToBeRemoved--
    else if (s[l] === 'U') yToBeRemoved++
    else yToBeRemoved--

    l++
  }

  st.add(`${curX},${curY}`)
  ans = Math.max(ans, r - l + 1)
}

console.log(ans)
