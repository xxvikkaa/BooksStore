export const BookAPI = (() => {
    const API_URL = 'https://68f3f873fd14a9fcc42a49bc.mockapi.io/bookstore/books';
    
    const getBooks = async () => {
        try {
            const response = await fetch(API_URL);
            const books = await response.json();
            return books;
        } catch (error) {
            return []; 
        }
    };

    return {
        getBooks
    };
})();