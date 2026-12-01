import { readFileSync } from 'node:fs';

const lines: string[] = readFileSync('input.txt', 'utf8').trim().split('\n');

function topKFrequent(input, k) {
    let hash = {}

    for (let num of input) {
        if (!hash[num]) hash[num] = 0
        hash[num]++
    }

    const hashToArray = Object.entries(hash)
    const sortedArray = hashToArray.sort((a,b) => b[1] - a[1])
    const sortedElements = sortedArray.map(num => parseInt(num[0]))
    return sortedElements.slice(0, k)
}

function leastKFrequent(input, k) {
    let hash = {}

    for (let num of input) {
        if (!hash[num]) hash[num] = 0
        hash[num]++
    }

    const hashToArray = Object.entries(hash)
    const sortedArray = hashToArray.sort((a,b) => a[1] - b[1])
    const sortedElements = sortedArray.map(num => parseInt(num[0]))
    return sortedElements.slice(0, k)
}

let partOne = topKFrequent(lines, 3);

console.log("Part one: " + (partOne[0] * partOne[1] * partOne[2]));

let partTwo = leastKFrequent(lines, 3);

console.log("Part two: " + (partTwo[0] * partTwo[1] * partTwo[2]));