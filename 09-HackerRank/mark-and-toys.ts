function maximumToys(prices: number[], k: number) {
  // Write your code here
  prices.sort((a, b) => a - b)

  let sum = 0
  let mx = 0

  for (let i = 0; i < prices.length; i++) {
    if (prices[i]! + sum <= k) {
      sum += prices[i]!
      mx++
    } else break
  }

  return mx
}
