import fs from 'fs';

export const inputArray = fs.readFileSync(new URL('./input.txt', import.meta.url), 'utf8').trim().split('\n').map((el) => Number(el));

export const findMostLeastCommonAndMultiply = (input: number[], mode : 'most' | 'least' = 'most') => {
    const numMap : Record<string, number> = {};

    for(const i of input){
        if(numMap?.[i]){
            numMap[i]++
        } else numMap[i] = 1
    }

    const sortable : number[][] = [];
    for(const i in numMap){
        sortable.push([Number(i), numMap[i]])
    }

    const sorted = sortable.sort((el1: number[], el2: number[]) => el1[1] - el2[1]);

    const ind = mode === 'most' ? sortable.length - 3 : 0;
    const last3 = sorted.splice(ind, 3).map(el => el[0]);

    const multiplied = last3.reduce((mult, el) => mult * el, 1);

    return multiplied;
}

console.log(findMostLeastCommonAndMultiply(inputArray, 'most'))
console.log(findMostLeastCommonAndMultiply(inputArray, 'least'))

// right answers: 
// most: 59343240
// least: 305154080