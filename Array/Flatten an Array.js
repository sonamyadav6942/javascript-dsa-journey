// Flatten an Array
// Meaning: Converting Nested array into single-level array.

// Expected output: [10, 20, 30, 40, 50, 60]

// JavaScript provides a method: Array.isArray() // It checks whether a value is an array or not.

let arr = [10, [20, 30], [40, [50, 60]]];

let result = [];

function flattenArray(arr) {

    for (let i = 0; i < arr.length; i++) {

        if (Array.isArray(arr[i])) {
            flattenArray(arr[i])
        }
        else {
            result.push(arr[i])
        }
    }
}

flattenArray(arr);

console.log(result);



/* // Flatten an Array.js

let arr = [10, [20, 30], [40, 50, 60]];

let newArr = [];

for(let i = 0; i < arr.length; i++){
    if(Array.isArray(arr[i])){
        for(let j = 0; j < arr[i].length; j++){
            newArr.push(arr[i][j]);
        }
    }
    else{
        newArr.push(arr[i]);
    }
}


console.log(newArr);
*/