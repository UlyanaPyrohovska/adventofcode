import fs from 'fs';

export function readAndParseInput(input: string) {
    return fs.readFileSync(new URL(input, import.meta.url), 'utf8').trim().split('\n');
}

export function breakIntoMatrix(inputArray: string[]){
    const matrix: number[][] = [];

    for(const [i, value] of inputArray.entries()){
        matrix[i] = [];
        value.trim().split('').forEach((j, _ind) =>{
            matrix[i][_ind] = j === '.' ? 0 : 1;
        })
    }
    
    return matrix;
}

export function findSymmetricalSquares(input: string){
    const inputArray = readAndParseInput(input);

    const matrix = breakIntoMatrix(inputArray);

    let squareCount = 0;
    const treePositions = [];

    for(const [i, value] of matrix.entries()){
        for(const [j, value] of matrix[i].entries()){
            if(value === 1){
                for(const _ind of [...Array(matrix.length - i).keys()]){
                    const m = i+_ind;
                    const n = j+_ind;
                    console.log(m, n)
                    console.log("i: ", i, "j: ", j)
                    if(n <= matrix.length && m <= matrix.length && !(m === i && n === j)){
                        const p1 = matrix[i+_ind][j];
                        const p2 = matrix[i][j+_ind];
                        const p3 = matrix[i+_ind][j+_ind];
                        console.log("Checking points for: ", `"${i}, ${j}"`, "1: ", i+_ind, j);
                        console.log("Checking points for: ", `"${i}, ${j}"`, "2: ", i, j+_ind);
                        console.log("Checking points for: ", `"${i}, ${j}"`, "3: ", i+_ind, j+_ind);
                        if(p1 === 1 && p2 === 1 && p3 === 1){
                            console.log("Tree postion:", i, j);
                            console.log(p1, p2, p3);
                            squareCount++;
                            treePositions.push("i: ", i, "j: ", j);
                        }
                    } else {
                        console.log("Going out of range")
                    }
                }
            }
        }
    }

    console.log("Number of squares: ", squareCount, treePositions);

    return squareCount;
}

export function findRotatedSquares(input: string){
    const inputArray = readAndParseInput(input);

    const matrix = breakIntoMatrix(inputArray);

    let squareCount = 0;
    const treePositions : string[] = [];

    for(const [i, value] of matrix.entries()){
        for(const [j, value] of matrix[i].entries()){
            if(value === 1){
                console.log('{')
                console.log("Edge found: ", i, j)
                for(const [ni, valuen1] of matrix.slice(i).entries()){
                    for(const [nj, valuenj] of valuen1.slice(j).entries()){
                        if(valuenj === 1 && !(i + ni === i && j + nj === j)){
                            console.log('Check for: ', i + ni, j + nj)
                            const p1 = matrix?.[i + ni + nj]?.[j + nj - ni] || 0;
                            const p2 = matrix?.[i + nj]?.[j - ni] || 0;
                            console.log("p1: ", i + ni + nj, j + nj - ni)
                            console.log("p2: ", i + nj,j - ni);
                            let str = ''
                            const arr = [ 
                                    `i: ${i}, j: ${j}`,
                                    `i: ${i + ni}, j: ${j + nj}`,
                                    `i: ${i + ni + nj}, j: ${j + nj - ni}`,
                                    `i: ${i + nj}, j: ${j - ni}`
                                ].sort().forEach((el) => str += el)
                            if(p1 && p2 && !treePositions.find((el) => str === el)){
                                console.log("Tree postion:", i, j);
                                squareCount++                               
                                treePositions.push(str);
                                
                            }
                        }
                    }
                }
                console.log('}')
            }
        }
    }

    console.log("Number of squares: ", squareCount, treePositions);

    return squareCount;
}