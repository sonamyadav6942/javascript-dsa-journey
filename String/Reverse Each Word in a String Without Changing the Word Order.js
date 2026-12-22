// Expected output: emoclew ot gnidoc

let str = "welcome to coding";

let words = str.split(" ");

let result = "";

for(let i = 0; i < words.length; i++){

    let word = words[i]
    let reverse = "";

    for(let j = word.length - 1; j >=0; j--){
     reverse = reverse + word[j];
    }

    result = result + reverse + " ";

}

console.log(result);