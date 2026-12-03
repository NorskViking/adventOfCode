import { readFileSync } from 'node:fs';

const lines: string[][] = readFileSync('input.txt', 'utf8').trim().split('\n');

console.log(lines[0][0]);