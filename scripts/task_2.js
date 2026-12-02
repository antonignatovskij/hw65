console.log("|==----Task 2----==|");

let numsArraysArray = [[1, 5, 12, 4, 3], [2, 3, 4, 5, 6, 7, 8, 9, 10], [3, 10, 17]];

let avgFunction = (numsArray) => { return numsArray.reduce((sum, current) => sum + current, 0) / numsArray.length };
for (let i = 0; i < numsArraysArray.length; i++) {
    console.log(avgFunction(numsArraysArray[i]));
}

console.log("|==--------------==|");