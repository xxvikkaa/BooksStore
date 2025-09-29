//1. Определи, является ли число чётным/нечётным.
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question("Введите число: ", (answer) => {

 if(answer % 2 == 0){
    console.log("четное");
 }else{
    console.log("нечетное");
 }
 readline.close();
});
