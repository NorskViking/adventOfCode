import { createFileReader } from "@utils/helpers";
import { copyFileSync } from "fs";

const reader = createFileReader(import.meta.url);
const puzzleData: string = reader.readInput('test_input.txt');
const puzzleLines: string[] = reader.readLines(puzzleData);

const tachyonMatrix: string[][] = puzzleLines.map(line => {
    return line.trim().split('').map(char => String(char));
})

const beamStartingPoint = (matrix: string[][]): [number, number] => {
    for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
        const row = matrix[rowIndex] ?? [0];
        for (let columnIndex = 0; columnIndex < row.length; columnIndex++) {
            if (row[columnIndex] === 'S') return [rowIndex, columnIndex];
        }
    }
    return [-1, -1]
};

const startPosition = beamStartingPoint(tachyonMatrix);
console.log(startPosition[1]);

function splitTachyonBeams(matrix: string[][], start: number[]): string[][] {
    const beamMatrix = [...matrix];
    beamMatrix[start[0]+1][start[1]] = '|';

    let timesBeamSplit = 0;

    for (let row = 0; row < beamMatrix.length; row++) {
        for (let col = 0; col < beamMatrix[row]!.length; col++) {
            
        }
    }


    return beamMatrix;
}

const newMatrix = splitTachyonBeams(tachyonMatrix, startPosition);
console.log(newMatrix);