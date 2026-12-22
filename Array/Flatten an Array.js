// Expected output: [10, 20, 30, 40, 50, 60]

let arr = [10, [20, 30], [40, [50, 60]]];

let result = [];

function flattenArray(arr) {

    for (let i = 0; i < arr.length; i++) {

        if (Array.isArray(arr[i])) {
            flattenArray(arr[i])
        }
        else {
            result.push(arr[i])
        }
    }
}

flattenArray(arr);

console.log(result);