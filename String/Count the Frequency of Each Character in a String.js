// Frequency of Each Character in a String
// To count how many times each character appears...

// Frequency means the number of times a particular character appears in a string.


/*
if (something already exists) {
    increase its value;
}
else {
    create it with an initial value;
}
*/


let str = "banana";

let frequency = {};

for(let i = 0; i < str.length; i++){

  if(frequency[str[i]]){
    frequency[str[i]]++
  }
  else{
    frequency[str[i]] = 1;
  }
}

console.log(frequency);

for(let key in frequency){
    console.log(key);
}
