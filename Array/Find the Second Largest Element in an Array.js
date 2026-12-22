// Second Largest Element in an Array

let arr = [10, 9, 5, 8, 10];

let largest = arr[0];

for(let i = 1; i < arr.length; i++){
    if(arr[i] > largest){
        largest = arr[i];
    }
}

let secondLargest = -Infinity;

for(let i = 1; i < arr.length; i++){
    if(arr[i] < largest && arr[i] > secondLargest){
        secondLargest = arr[i];
    }
}

console.log("Second largest from an element is", secondLargest);