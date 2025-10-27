export const BookAPI = (() => {
    const API_URL = 'https://68f3f873fd14a9fcc42a49bc.mockapi.io/bookstore/books';
    let cachBooks = null;
    const getBooks = async () => {
        if(cachBooks){
            return cachBooks;
        }

        try {
            const response = await fetch(API_URL);
            const books = await response.json();
            cachBooks=books;
            return books;
        } catch (error) {
            return []; 
        }
    };

    return {
        getBooks
    };
})();