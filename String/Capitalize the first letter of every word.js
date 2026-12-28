let str = "hello world javascript";

let words = str.split(" ");

let finalResult = "";

for(let i = 0; i < words.length; i++){

    let word = words[i];
    
    let result = word[0].toUpperCase() + word.slice(1);

    finalResult = finalResult + result + " ";

}

console.log(finalResult);