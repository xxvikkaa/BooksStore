//2.Выведи только чётные числа из массива.
const readline = require('readline').createInterface({
input: process.stdin,
output: process.stdout
});

let arr = [];
let count = 0;

function Num(){
    if(count<5){ 
    readline.question(`Vvedite chislo ${count+1} :`, (n)=>{
        let num = Number(n);

        arr.push(num);
        count++;
        Num();
    });
    }else{
        let arr2 =[];
        for(let i = 0; i < 5; i++){
            if(arr[i] % 2 == 0){
                arr2.push(arr[i]);
            }

        }
    
        console.log("Массив:", arr);
        console.log("Новый массив:", arr2);
        readline.close();
    }
}
console.log('Введите 5 чисел:');
Num();