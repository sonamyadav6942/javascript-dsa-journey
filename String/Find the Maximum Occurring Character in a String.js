// Maximum Occurring Character in a String

let str = "JavaSccripptttJ";
let frequency = {};
let maxCount = 0;
let maxChar = "";
for(let i = 0; i < str.length; i++){
    if(frequency[str[i]]){
        frequency[str[i]]++;
    }
    else{
        frequency[str[i]] = 1;
    }
}
for(let key in frequency){
    if(frequency[key] > maxCount){
    maxCount = frequency[key];
    maxChar = key;
    }
}

console.log(maxChar, "appears", maxCount, "times");
