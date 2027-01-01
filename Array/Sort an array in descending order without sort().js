let arr = [89, 12, 45, 2, 67, 23];

for(let i = 0; i < arr.length; i++){
    
    for(let j = i + 1; j < arr.length; j++){
     
        if(arr[i] < arr[j]){
            let temp = arr[j];
            arr[j] = arr[i];
            arr[i] = temp;
        }
    }
}

console.log("After sorted an array will be", arr);
