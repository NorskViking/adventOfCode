import { readFileSync } from 'node:fs';

const waypoints: string[] = readFileSync('input.txt', 'utf8').trim().split('');

//console.log(lines);

function distanceToNextWaypoint(current: string, next: string): number {
    let distance: number = 0;
    switch (current) {
        case 'r':
            if (next === 'r') {
                distance = 6;
            } else if (next === 'o') {
                distance= 1;
            } else if (next === 'y') {
                distance = 2;
            } else if (next === 'g') {
                distance = 3;
            } else if (next === 'b') {
                distance = 4;
            } else if (next === 'v') {
                distance = 5;
            }
            break;
        case 'o':
            if (next === 'r') {
                distance = 5;
            } else if (next === 'o') {
                distance = 6;
            } else if (next === 'y') {
                distance = 1;
            } else if (next === 'g') {
                distance = 2;
            } else if (next === 'b') {
                distance = 3;
            } else if (next === 'v') {
                distance = 4;
            }
            break;
        case 'y':
            if (next === 'r') {
                distance = 4;
            } else if (next === 'o') {
                distance = 5;
            } else if (next === 'y') {
                distance = 6;
            } else if (next === 'g') {
                distance = 1;
            } else if (next === 'b') {
                distance = 2;
            } else if (next === 'v') {
                distance = 3;
            }
            break;
        case 'g':
            if (next === 'r') {
                distance = 3;
            } else if (next === 'o') {
                distance = 4;
            } else if (next === 'y') {
                distance = 5;
            } else if (next === 'g') {
                distance = 6;
            } else if (next === 'b') {
                distance = 1;
            } else if (next === 'v') {
                distance = 2;
            }
            break;
        case 'b':
            if (next === 'r') {
                distance = 2;
            } else if (next === 'o') {
                distance = 3;
            } else if (next === 'y') {
                distance = 4;
            } else if (next === 'g') {
                distance = 5;
            } else if (next === 'b') {
                distance = 6;
            } else if (next === 'v') {
                distance = 1;
            }
            break;
        case 'v':
            if (next === 'r') {
                distance = 1;
            } else if (next === 'o') {
                distance = 2;
            } else if (next === 'y') {
                distance = 3;
            } else if (next === 'g') {
                distance = 4;
            } else if (next === 'b') {
                distance = 5;
            } else if (next === 'v') {
                distance = 6;
            }
            break;
        default:
            throw Error('Invalid waypoint');
    }
    return distance;
}

function sortWaypoints(toSort: Array<string>) {
    const order = ['r', 'v', 'b', 'g', 'y', 'o']
    const rank = new Map(order.map((ch, i) => [ch, i]))

    const sorted = [...toSort].sort((x, y) => rank.get(x)! - rank.get(y)!)

    return sorted;
    /*
    let hash = {}

    for (let point of toSort) {
        if (!hash[point]) hash[point] = 0
        hash[point]++
    }

    const hashToArray = Object.entries(hash);

    return hashToArray;
    */
}

// PART ONE

let totalDistance: number = distanceToNextWaypoint('r', waypoints[0]);

for (let i = 0; i < waypoints.length; i++) {
    totalDistance += distanceToNextWaypoint(waypoints[i], waypoints[i+1]);
}

console.log("part one: " + totalDistance);

// PART TWO

let sortedProgram = sortWaypoints(waypoints);

let sortedTotalDistance: number = distanceToNextWaypoint('r', sortedProgram[0]);
for (let y = 0; y < sortedProgram.length; y++) {
    sortedTotalDistance += distanceToNextWaypoint(sortedProgram[y], sortedProgram[y+1])
}

console.log("part two: " + sortedTotalDistance);