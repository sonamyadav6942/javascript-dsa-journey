// Expected output: [1, 3, 4, 5, 6]

let arr1 = [1, 2, 3, 4, 5, 6, 7];
let arr2 = [4, 5, 6, 9, 1, 3, 8];

let newArr = [];

for(let i = 0; i < arr1.length; i++){
    if(arr2.includes(arr1[i])){
        newArr.push(arr1[i]);
    }
}

console.log(newArr);