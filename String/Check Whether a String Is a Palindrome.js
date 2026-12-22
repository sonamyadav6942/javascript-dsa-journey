// A palindrome is a word that reads the same from left to right and right to left.

/*
Palindrome
level
Reverse = level

Not Palindrome
hello
Reverse = olleh
*/

let str = "level";

// str = str.toLowerCase();

let reversed = "";

for(let i = str.length - 1; i >= 0; i--){
    reversed = reversed + str[i];
}

if(str === reversed){
    console.log(str, "is a Palindrome.")
}

else{
    console.log(str, "is not a Palindrome.")
}
