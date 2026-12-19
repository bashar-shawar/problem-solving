function rotLeft(a: number[], d: number) {
  // Write your code here
  let b = Array.from(a)

  let j = 0
  for (let i = d % a.length; i < a.length; i++) {
    a[j] = b[i]!
    j++
  }

  for (let i = 0; i < d % a.length; i++) {
    a[j] = b[i]!
    j++
  }

  return a

  // or just:
  // while (d--) a.push(a.shift())
  // return a
}
