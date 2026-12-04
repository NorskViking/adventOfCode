import { readFileSync } from 'node:fs';

const lines: string[] = readFileSync('input.txt', 'utf8').trim().split('\n');

// PART ONE - FIND FEWEST POSSIBLE INSTRUCTIONS

const testList: string[] = ["rgbrgbrgbr", "?rv", "r??v???v", "??bg?v??", "??b?????", "???"]

//console.log(testList[0])

function shortestPattern(text: string, filler="r"): string {
    for (let patternLength = 1; patternLength <= text.length; patternLength++) {
        const pattern: string[] = Array(patternLength).fill("?")
        let fits = true

        for (let index = 0; index < text.length; index++) {
            const char = text[index]
            if (char === "?") continue

            const slot = index % patternLength
            if (pattern[slot] === "?") pattern[slot] = char
            else if (pattern[slot] !== char) {
                fits = false
                break
            }
        }
        if (fits) return pattern.map(char => char === "?" ? filler : char).join("")
    }
    return ""
}

let shortestPossibleInstructions = 0;

for (let barcode of lines) {
    //console.log(shortestPattern(barcode))
    let pattern = shortestPattern(barcode)
    shortestPossibleInstructions += pattern.length
}

console.log("part one: " + shortestPossibleInstructions)

// PART TWO - CREATE ONE LONG BARCODE AND FIND SHORTEST POSSIBLE SUBSTRING

let singleBarcode: string = ""

for (let line of lines) {
    singleBarcode += line
}

//console.log(singleBarcode)
let testBar = "rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r"

let shortestPossibleSubstring = shortestPattern(singleBarcode)

console.log("part two: " + shortestPossibleSubstring.length)