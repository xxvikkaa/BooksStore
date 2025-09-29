//2.Найди наибольшее из трёх чисел.
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});
readline.question("Введите 1 число: ", (a)=> {
    readline.question("Введите 2 число: ", (b)=>{
        readline.question("Введите 3 число: ", (c)=>{

var max;  

if(a>=b && a>=c){
    max=a;
}else if(b>=a && b>=c){
    max=b;
}else{
    max=c;
}
console.log("Наибольшее число :", max);
readline.close();
         });
    });

});