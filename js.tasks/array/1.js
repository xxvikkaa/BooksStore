//1.сумма массива
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

let array = [];
let count = 0;

function Num() {
    if (count < 5) {  
        readline.question(`Введите число ${count + 1}: `, (n) => {
            let number = Number(n);
            
           
                array.push(number);
                count++;
                Num(); 
            
        });
    } else {
        let sum = 0;
        for (let num of array) {
            sum += num;
        }
        
        console.log("Массив:", array);
        console.log("Сумма:", sum);
        readline.close();
    }
}

console.log('Введите 5 чисел:');
Num();