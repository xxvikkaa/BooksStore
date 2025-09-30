
//3.Напиши калькулятор: две переменные и операция (+, -, *, /), выведи результат.
function calculator() {
    const readline = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
    });

    readline.question("1 число: ", (a) => {
        readline.question("2 число: ", (b) => {
            readline.question("+, -, *, / ", (oper) => {
                a = Number(a);
                b = Number(b);

                if (oper === '+') {
                    console.log("a + b =", a + b);
                } else if (oper === '-') {
                    console.log("a - b =", a - b);
                } else if (oper === '*') {
                    console.log("a * b =", a * b);
                } else if (oper === '/') {
                    if (b != 0) {
                        console.log("a / b =", a / b);
                    } else {
                        console.log("Дел на 0");
                    }
                }

                readline.close();
            });
        });
    });
}

calculator();