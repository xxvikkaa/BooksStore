//3.Отсортируй массив по убыванию.
const readline = require('readline').createInterface({
input: process.stdin,
output: process.stdout
});

let arr = [];
let count = 0;

function Num(){
    if(count<5){
        readline.question(`Введите число ${count+1}:`, (n)=>{
            let num =Number(n);

            arr.push(num);
            count++;
            Num();
        })
    }else{
        arr.sort((a, b) => b - a);
        console.log(arr); 
        readline.close();
    }
}
console.log('Введите 5 чисел:');
Num();
