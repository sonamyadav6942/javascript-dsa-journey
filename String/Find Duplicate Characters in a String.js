// Duplicate Characters in a String

let str = "programming";

let frequency = {};

for(let i = 0; i < str.length; i++){
   if(frequency[str[i]]){
        frequency[str[i]]++;
    }
    else
   {
       frequency[str[i]] = 1;
   }
}
    for(let key in frequency){
        if(frequency[key] > 1){
            console.log(key, "appears", frequency[key], "times");
        }
    }