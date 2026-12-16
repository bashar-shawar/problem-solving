function merge(intervals: number[][]): number[][] {
  intervals.sort((a, b) => a[0]! - b[0]!)

  let ans: number[][] = []
  ans.push(intervals[0]!)

  for (let i = 1; i < intervals.length; i++) {
    let currInterval: number[] = intervals[i]!
    let prevInterval: number[] = ans[ans.length - 1]!

    if (prevInterval[1]! >= currInterval[0]!) {
      if (prevInterval[1]! < currInterval[1]!)
        prevInterval[1]! = currInterval[1]!
    } else {
      ans.push(currInterval)
    }
  }

  return ans
}
