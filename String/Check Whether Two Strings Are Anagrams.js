let str1 = "listen";
let str2 = "silent";

let newStr1 = str1.split("");
let newStr2 = str2.split("");

console.log(newStr1);
console.log(newStr2);

newStr1.sort();
newStr2.sort();

console.log(newStr1);
console.log(newStr2);

let result1 = newStr1.join("");
let result2 = newStr2.join("");

console.log(result1);
console.log(result2);

if(result1 === result2){
    console.log(str1, "and", str2, "are Anagrams");
}

else{
    console.log(str1, "and", str2, "are not Anagrams");
}
