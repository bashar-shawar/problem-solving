// Complete the getMinimumCost function below.
function getMinimumCost(k: number, c: number[]) {
  c.sort((a, b) => a - b)

  let multWith = 1
  let sum = 0
  let tempK = k

  for (let i = c.length - 1; i >= 0; i--) {
    sum += c[i]! * multWith
    tempK--

    if (tempK === 0) {
      tempK = k
      multWith++
    }
  }

  return sum
}
