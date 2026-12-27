function floodFill(
  image: number[][],
  sr: number,
  sc: number,
  color: number,
): number[][] {
  const n = image.length
  const m = image[0].length

  const oldColor = image[sr][sc]

  const que: [number, number][] = []
  const visited = new Set()

  let head = 0

  que.push([sr, sc])
  visited.add(`${sr},${sc}`)

  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]

  while (head < que.length) {
    const [x, y] = que[head++]

    image[x][y] = color

    for (const [dx, dy] of directions) {
      let xx = dx + x
      let yy = dy + y

      if (
        xx >= 0 &&
        xx < n &&
        yy >= 0 &&
        yy < m &&
        !visited.has(`${xx},${yy}`) &&
        image[xx][yy] === oldColor
      ) {
        visited.add(`${xx},${yy}`)
        que.push([xx, yy])
      }
    }
  }

  return image
}
