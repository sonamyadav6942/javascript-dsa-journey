let str1 = "JavaScript";
let str2 = "JavaScript";

let isEqual = true;

if (str1.length !== str2.length) {
    isEqual = false;
}

else {
    for (let i = 0; i< str1.length; i++) {
        if (str1[i] !== str2[i]) {
            isEqual = false;
            break;
        }
    }
}

if (isEqual) {
    console.log("Strings are equal");
}

else {
    console.log("Strings are not equal");
}