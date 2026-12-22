// Remove Duplicate Characters

let str = "aaaaaaabbbbbbbbbbbcccccc";

let result = "";

for(let i = 0; i < str.length; i++){
    if(!result.includes(str[i])){
        result = result + str[i];
    }
}
console.log("After removing duplicate character from", str,"will be", result);