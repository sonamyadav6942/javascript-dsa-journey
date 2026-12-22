// Second Smallest Element

let arr = [10, 9, 5, 8, 5];

let smallest = arr[0];

for(let i = 1; i < arr.length; i++){
    if(arr[i] < smallest){
        smallest = arr[i];
    }
}

let secondSmallest = Infinity;

for(let i = 1; i < arr.length; i++){
    if(arr[i] > smallest && arr[i] < secondSmallest){
        secondSmallest = arr[i];
    }
}

console.log("Second smallest from an element is", secondSmallest);