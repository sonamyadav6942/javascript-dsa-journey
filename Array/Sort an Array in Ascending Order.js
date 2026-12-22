// Arrange the array elements from smallest to largest.

// Expected output: [1, 2, 3, 5, 8]

let arr = [5, 2, 8, 1, 3];

for(let j = 0; j < arr.length - 1; j++){

    for(let i = 0; i < arr.length - 1 - j; i++){
        if(arr[i] > arr[i + 1]){
            let temp = arr[i];
            arr[i] = arr[i + 1];
            arr[i + 1] = temp;
        }
    }
}

console.log(arr);
