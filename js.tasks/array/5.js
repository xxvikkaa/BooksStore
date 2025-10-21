//5.Напишите свою реализацию метода map.(квадрат числа)
function myMap(array, callback) {
    let result = [];
    
    for (let i = 0; i < array.length; i++) {
        let newValue = callback(array[i], i, array);
        result.push(newValue);
    }
    
    return result;
}

arr1 =[1, 6, 7, 8, 9];

let squer = myMap(arr1, x => x * x);
console.log(squer);

//6.Напишите свою реализацию метода filter.(числа кратные 3)
function myFilter(array, callback) {
    let result = [];
    
    for (let i = 0; i < array.length; i++) {
        if (callback(array[i], i, array)) {
            result.push(array[i]);
        }
    }
    
    return result;
}

 arr2 =[4, 5, 9, 8, 3, 6];
 let three = myFilter(arr2, x=> x % 3 == 0 );
 console.log(three);

 //7.Напишите свою реализацию метода reduce
 function myReduce(array, callback, iValue) {
    let accumulator;
    let startIndex;
    
    if (iValue !== undefined) {
        accumulator = iValue;
        startIndex = 0;
    } else {
        accumulator = array[0];
        startIndex = 1;
    }
    
    for (let i = startIndex; i < array.length; i++) {
        accumulator = callback(accumulator, array[i], i, array);
    }
    
    return accumulator;
}

arr3=[3, 5, 7, 3, 7, 9];
let sum = myReduce(arr3,  (acc, curr) => acc + curr, 0);
console.log(sum);


