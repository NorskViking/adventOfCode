import { readFileSync } from 'node:fs';

const lines: string[][] = readFileSync('input.txt', 'utf8').trim().split('\n');

// Locate all trees in the grid
const treeCoordinates = [];
for (let row = 0; row < lines.length; row++) {
    for (let column = 0; column < lines[row].length; column++) {
        let tree = [row, column]
        if (lines[row][column] === '#') {
            treeCoordinates.push(tree)
        }
    }
}

console.log(treeCoordinates.length);

const treeMap = new Set(treeCoordinates.map(([x, y]) => `${x},${y}`))

console.log(treeCoordinates.length + " " + treeMap.size)

let squaresCounted: number = 0;

for (const [x, y] of treeCoordinates) {
    for (const [x2, y2] of treeCoordinates) {
        if (x2 !== x || y2 <= y) continue
        const d = y2 - y
        if (treeMap.has(`${x + d},${y}`) && treeMap.has(`${x + d},${y2}`)) squaresCounted++
    }
}

console.log("part one: " + squaresCounted);

// PART TWO

type Coord = [number, number];
const trees: Coord[] = [];

for (let row = 0; row < lines.length; row++) {
    for (let column = 0; column < lines[row].length; column++) {
        //let tree = [row, column]
        if (lines[row][column] === '#') {
            trees.push([row, column])
        }
    }
}


function countAllSquares(coordinates: Coord[]): number {
    let maxX = 0
    let maxY = 0
    for (const [x, y] of coordinates) {
        if (x > maxX) maxX = x
        if (y > maxY) maxY = y
    }

    const gridHeight = maxY + 1
    const toKey = (x: number, y: number) => x * gridHeight + y
    const existingCoords = new Set(coordinates.map(([x, y]) => toKey(x, y)))

    const coordsExists = (x: number, y: number) =>
        x >= 0 && y >= 0 && x <= maxX && y <= maxY && existingCoords.has(toKey(x, y))

    let sidesMatched = 0

    for (let firstIndex = 0; firstIndex < coordinates.length; firstIndex++) {
        const [startX, startY] = coordinates[firstIndex]

        for (let secondIndex = firstIndex + 1; secondIndex < coordinates.length; secondIndex++) {
            const [endX, endY] = coordinates[secondIndex]

            const sideX = endX - startX
            const sideY = endY - startY
            if (sideX === 0 && sideY === 0) continue

            // Rotate 90* counter-clockwise
            const leftCornerAExists = coordsExists(startX - sideY, startY + sideX)
            const leftCornerBExists = coordsExists(endX - sideY, endY + sideX)
            if (leftCornerAExists && leftCornerBExists) sidesMatched++

            // Rotate 90* clockwise
            const rightCornerAExists = coordsExists(startX + sideY, startY - sideX)
            const rightCornerBExists = coordsExists(endX + sideY, endY - sideX)
            if (rightCornerAExists && rightCornerBExists) sidesMatched++
        }
    }

    return sidesMatched / 4
}

console.log("part two: " + countAllSquares(trees))