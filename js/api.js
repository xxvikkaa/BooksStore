// js/api.js - СУПЕР ПРОСТОЙ ВАРИАНТ
export const BookAPI = (() => {
    const API_URL = 'https://68f3f873fd14a9fcc42a49bc.mockapi.io/bookstore/books';
    
    const getBooks = async () => {
        try {
            console.log('🔄 Загружаем книги с API...');
            const response = await fetch(API_URL);
            const books = await response.json();
            console.log('✅ Книги загружены:', books.length);
            return books;
        } catch (error) {
            console.log('❌ Ошибка загрузки книг:', error);
            return []; // Просто возвращаем пустой массив
        }
    };

    return {
        getBooks
    };
})();