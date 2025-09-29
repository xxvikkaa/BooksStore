//Напиши функцию, которая возвращает факториал числа.

const readline = require('readline').createInterface({
    input:process.stdin,
    output: process.stdout
});

readline.question("введите число: ", (n)=> {
    n = Number(n);

function factorial(n) {
    var result = 1;
    
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    
    return result;
}
result = factorial(n);
console.log(result);
readline.close();
});
