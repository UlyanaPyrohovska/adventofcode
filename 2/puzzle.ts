import fs from 'fs';

type Color = 'r'|'o'|'y'|'g'|'b'|'v';

export const inputArray = fs.readFileSync(new URL('./input.txt', import.meta.url), 'utf8').trim().split('');

const row = 'roygbv'.split('');

export function calculateSteps(directions: string[], start: Color  = 'r') {
    let position = row.indexOf(start);
    let relativePos = position;

    for(const i of directions){
        const nextPos = row.findIndex((str) => str === i );
        if(nextPos > relativePos){
            position = position + nextPos - relativePos;
            relativePos = nextPos;
        } else {
            position = position + (6 - relativePos) + nextPos;
            relativePos = nextPos;
        }
    }

    return position;
}

// right answer: 3315

export function rearrangeInstructions(directions: string[], start: Color  = 'r') {
    let position = row.indexOf(start);
    const scoreMap: Record<string, number> = {};

    row.forEach((el, _ind) => { 
        scoreMap[el] = position >= _ind ? row.length - position + _ind : _ind - position
    });

    const sortedRow = [...row].sort((el1, el2) => scoreMap[el2] - scoreMap[el1] )

    const countMap: Record<string, number> = {};

    for(const i of directions){
        countMap[i] = (countMap[i] ?? 0) + 1;
    }

    let newArray: string[] = sortedRow.flatMap(c => Array(countMap[c] ?? 0).fill(c));

    return calculateSteps(newArray, start)
}

// right answer: 5407
