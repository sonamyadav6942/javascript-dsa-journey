let arr = [10, 45, 23, 89, 12, 67];

let smallest = arr[0];

for(let i = 1; i < arr.length; i++){
    if(arr[i] < smallest){
        smallest = arr[i];
    }
}

console.log("Smallest element from an array is", smallest);