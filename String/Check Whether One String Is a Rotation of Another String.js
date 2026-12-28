// Expected Output: true
const str1 = "ABCD";
const str2 = "CDAB";        

if(str1.length === str2.length && (str2+str2).includes(str1)){
    console.log(true);
}
    
else{
 console.log(false);   
}




