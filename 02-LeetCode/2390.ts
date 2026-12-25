function removeStars(s: string): string {
  let stk = []

  for (let ch of s) {
    if (ch === '*' && stk.length > 0) stk.pop()
    else stk.push(ch)
  }

  return stk.join('')
}
