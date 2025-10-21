//2.Найди наибольшее из трёх чисел.
function findMaxNumber() {
    const readline = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
    });

    readline.question("Введите 1 число: ", (A) => {
        readline.question("Введите 2 число: ", (B) => {
            readline.question("Введите 3 число: ", (C) => {
                const a = Number(A);
                const b = Number(B);
                const c = Number(C);

                let max;
                if (a >= b && a >= c) {
                    max = a;
                } else if (b >= a && b >= c) {
                    max = b;
                } else {
                    max = c;
                }

                console.log("Наибольшее число:", max);
                readline.close();
            });
        });
    });
}

findMaxNumber();