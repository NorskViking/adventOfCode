import { readFileSync } from 'node:fs';

const lines: string[] = readFileSync('input.txt', 'utf8').trim().split('\n');
const testLines: string[] = readFileSync('test.txt', 'utf8').trim().split('\n');

const gridMap = new Map<number, Set<number>>()

function addOneWay(from: number, to: number) {
    if (!gridMap.has(from)) {
        gridMap.set(from, new Set())
    }
    gridMap.get(from)!.add(to)
}

function connectNeighbor(light: number, neighbor: number) {
    addOneWay(light, neighbor)
    addOneWay(neighbor, light)
}

const digits: number[][] = []

for (let line of lines) {
    digits.push(line.match(/\d+/g)?.map(Number) || [])
}

//console.log(digits)

for (let lightSet of digits) {
    for (let l = 1; l < lightSet.length; l++) {
        connectNeighbor(lightSet[0], lightSet[l])
    }
}

for (const [light, neighbors] of gridMap) {
    if (neighbors.size === 3) {
        console.log(light, [...neighbors], neighbors.size)
    }
}