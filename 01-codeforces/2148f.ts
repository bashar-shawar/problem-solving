const fs = require('fs')

let I = 0
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number)

let t = input[I++]
while (t--) {
  let n = input[I++]

  let arrs: number[][] = []

  for (let i = 0; i < n; i++) {
    let k = input[I++]
    let arr = Array(k).fill(0)

    for (let j = 0; j < k; j++) arr[j] = input[I++]

    arrs.push(arr)
  }

  let ans = []

  while (arrs.length > 0) {
    arrs.sort((a, b) => {
      let len = Math.min(a.length, b.length)

      for (let i = 0; i < len; i++) {
        if (a[i] !== b[i]) return a[i]! - b[i]!
      }

      return a.length - b.length
    })

    let firstArr = arrs[0]!

    for (let i = 0; i < firstArr.length; i++) ans.push(firstArr[i])

    let tempArrs: number[][] = []
    for (let arr of arrs) {
      if (arr.length <= firstArr.length) continue

      let tempArr = []
      for (let x = firstArr.length; x! < arr.length; x!++)
        tempArr.push(arr[x!]!)

      tempArrs.push(tempArr)
    }

    arrs = tempArrs
  }

  for (let i = 0; i < ans.length; i++) {
    process.stdout.write(ans[i] + ' ')
  }
  console.log()
}
