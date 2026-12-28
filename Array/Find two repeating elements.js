// Expected output: [2, 3]

let arr = [1, 2, 3, 4, 2, 5, 3];

let result = [];

for (let i = 0; i < arr.length; i++) {

    for (let j = i + 1; j < arr.length; j++) {

        if (arr[i] === arr[j]) {

            if (!result.includes(arr[i])) {
                result.push(arr[i]);
            }

        }

    }

}

console.log(result);