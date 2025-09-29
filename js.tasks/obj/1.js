//1.Создай объект book с полями: title, author, year.
//2.Выведи строку: "Название: <title>, Автор: <author>".
//3.Измени поле year на другое значение.
//4.Добавь поле genre, если его нет.
//5.Создай массив из 3 объектов книг. Напиши функцию, которая выводит названия всех книг.


let book = {
    title: "Mystery of the island",
    author: "Jane Smith",
    year: 2020,
    genre: "Mystery"
};

let books =[
    {
        title:"Davinchi Code",
        author:"Dan Brown",
        year: 2006,
        genre:"Mystery"
    },
    {
        title:"The Capitans daughter",
        author:"Alexander Pushkin",
        year: 1836,
        genre:"Novel"
    },
    {
        title:"1984",
        author:"George Orwell",
        year: 1949,
        genre:"novel"
    }
];

function allbooks(books){
    books.forEach((books, i) => {
        console.log(`${i+1}.${books.title}`);
    });
}

book.year = 2025;

allbooks(books);

console.log(`Название: ${book.title}, Автор: ${book.author}`);