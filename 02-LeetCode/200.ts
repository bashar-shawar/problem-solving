function numIslands(grid: string[][]): number {
  const n = grid.length
  const m = grid[0]!.length

  const visited = new Set()

  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]

  function dfs(i: number, j: number) {
    const stk: [number, number][] = []

    stk.push([i, j])
    visited.add(`${i},${j}`)

    while (stk.length > 0) {
      let [i, j] = stk.pop()!

      for (let [di, dj] of directions) {
        let ni = i + di!
        let nj = j + dj!

        if (
          ni >= 0 &&
          ni < n &&
          nj >= 0 &&
          nj < m &&
          grid[ni]![nj] === '1' &&
          !visited.has(`${ni},${nj}`)
        ) {
          visited.add(`${ni},${nj}`)
          stk.push([ni, nj])
        }
      }
    }
  }

  let numOfIslands = 0
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (grid[i]![j] === '1' && !visited.has(`${i},${j}`)) {
        dfs(i, j)
        numOfIslands++
      }
    }
  }

  return numOfIslands
}
