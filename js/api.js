export const BookAPI = (() => {
    const API_URL = 'https://68f3f873fd14a9fcc42a49bc.mockapi.io/bookstore/books';
    let cachedBooks = null; 
    
    const getBooks = async () => {
        if (cachedBooks) {
            return cachedBooks;
        }
        
        try {
            loading(true);
            const response = await fetch(API_URL);
            if(!response.ok){
                throw new Error('Ошибка загрузки');
            }
            const books = await response.json();
            loading(false);
            
            cachedBooks = books; 
            return books;

        } catch (error) {
            loading(false);
            console.error('Ошибка:', error);
            return []; 
        }
    };

    const loading = (load) => {
        let loader = document.getElementById('loading-indicator');
        
        if (!loader) {
            loader = document.createElement('div');
            loader.id = 'loading-indicator';
            loader.innerHTML = `<p>Загружаем книги...</p>`;
            document.body.appendChild(loader);
        }
        
        loader.style.display = load ? 'block' : 'none';  
    };


    return {
        getBooks
    };
})();