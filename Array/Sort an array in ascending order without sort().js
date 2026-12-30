// Expected output: [10, 20, 30, 40, 50]

// Ascending order means arranging numbers from smallest to largest.

let arr = [40, 10, 30, 20, 50];

for(let i = 0; i < arr.length; i++){
    for(let j = i + 1; j < arr.length; j++){
        if(arr[i] > arr[j]){
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
}

console.log("After sorted array", arr);