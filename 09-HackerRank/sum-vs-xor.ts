function sumXor(n: number): number {
  // Write your code here
  if (n === 0) return 1

  let nn: string = n.toString(2) // converting the number into a binary string

  let numOfZeros = 0
  for (let ch of nn) if (ch === '0') numOfZeros++

  return Math.pow(2, numOfZeros)
}
