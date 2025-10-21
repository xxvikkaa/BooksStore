//1. Определи, является ли число чётным/нечётным.


function Numb() {
    const readline = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
    });

    readline.question("Введите число: ", (answer) => {
        const num = Number(answer);
        
        if (num % 2 == 0) {
            console.log("четное");
        } else {
            console.log("нечетное");
        }
        
        readline.close();
    });
}

Numb();
