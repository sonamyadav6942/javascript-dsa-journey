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

let str = "JavaScriptjava";

let frequency = {};

for(let i = 0; i < str.length; i++){
  if(frequency[str[i]]){
    frequency[str[i]]++
  }
  else{
    frequency[str[i]] = 1
}
}
for(let key in frequency){
  if(frequency[str[key]]){
    console.log(key, "appears", str[key], "times")
  }
}

