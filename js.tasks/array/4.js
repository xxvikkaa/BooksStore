//4.Даны два массива чисел. Напишите функцию, которая создаст новый массив, содержащий только те элементы, которые встречаются в обоих массивах.
let arr1 =[1, 2, 5, 7, 8, 9];
let arr2 =[3, 2, 8, 4, 7, 1];

function findCommonElements(arr1, arr2) {
    let common = [];
    
    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                if (!common.includes(arr1[i])) {
                    common.push(arr1[i]);
                }
            }
        }
    }
    
    return common;
}

let arr3 = findCommonElements(arr1, arr2);

console.log(arr3); 