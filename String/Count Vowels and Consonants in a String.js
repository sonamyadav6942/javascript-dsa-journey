/*
In English:
- Vowels: a, e, i, o, u
- Consonants: All other alphabet letters, such as b, c, d, f, g...
*/


let str = "JavaScript";

let vowel = 0;
let consonants = 0;

for (let i = 0; i < str.length; i++){
    if("aeiou".includes(str[i].toLowerCase)){
        vowel ++;
    }
    else{
        consonants++
    }
}
    console.log("Vowels", vowel);
    console.log("Consonant", consonants);