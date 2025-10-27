export const SearchModule = (() => {
    let searchInput = null;
    let books = []; 

    const init = (booksData) => { 
        books = booksData; 
        setupSearch();
    };

    const setupSearch = () => {
        searchInput = document.querySelector('.search-input');
        
        createResultsContainer();
        document.getElementById('search-result').style.display = 'none';
        if (searchInput) {
            const debouncedHandleSearch = debounce(function(value) {
                handleSearch(value);
            }, 300);
            
            searchInput.addEventListener('input', function() {
                debouncedHandleSearch(this.value);
            });
        }
        
        setupBackButton();
    };

    const debounce = (func, delay) => {
        let timeoutId;
        return function(...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(this, args), delay);
        };
    };

    const setupBackButton = () => {
        const backButton = document.getElementById('back-to-main');
        if (backButton) {
            backButton.addEventListener('click', function() {
                document.getElementById('main-content').style.display = 'block';
                document.getElementById('search-result').style.display = 'none';
                if (searchInput) {
                    searchInput.value = ''; 
                }
            });
        }
    };

    const createResultsContainer = () => {
        if(document.getElementById('search-result')) return;
         
        const searchResult = document.createElement('div');
        searchResult.id ='search-result';
        searchResult.className='search-result-cont';
        searchResult.innerHTML=`
            <div class="search-header">
                <button id="back-to-main" class="back-button">← Back to main page</button>
                <h2>Search Results</h2>
            </div>
            <div class="results-grid" id="results-grid"></div>
        `;
        const footer = document.querySelector('.footer');
        document.body.insertBefore(searchResult, footer);
    };

    const handleSearch = (searchTerm) => {
        const mainContent = document.getElementById('main-content');
        const searchResult = document.getElementById('search-result');

        if(!searchTerm.trim()){
            if (mainContent) mainContent.style.display = 'block';
            if (searchResult) searchResult.style.display = 'none';
            return;
        }

        const foundBooks = searchBooks(searchTerm);
        createResultsContainer();
        if (searchResult) searchResult.style.display = 'block';
        if (mainContent) mainContent.style.display = 'none';
        displaySearchResults(foundBooks);
    };

    const searchBooks = (searchTerm) => {
        const searchText = searchTerm.toLowerCase().trim();
        const foundBooks = [];
        const uniqueIds = new Set();

        books.forEach(book => {
            if (uniqueIds.has(book.id)) return;

            const title = book.title.toLowerCase();
            const author = book.author.toLowerCase();
            const description = book.description.toLowerCase();

            if(title.includes(searchText) || author.includes(searchText) || description.includes(searchText)){
                foundBooks.push(book);
                uniqueIds.add(book.id);
            }
        });
        
        return foundBooks;
    };

    const createBookCard = (book) => {
        return `
            <div class="book-card">
                <img src="${book.image}" alt="${book.title}" class="book-image">
                <h3 class="book-title">${book.title}</h3>
                <div class="book-details">
                    <span class="book-author">${book.author} • </span>
                    <span class="book-rating">${'<i class="fas fa-star"></i>'.repeat(book.rating)}</span>
                </div>
                <p class="book-description">${book.description}</p>
                <button class="add-cart-btn" data-book-id="${book.id}">
                    <i class="fas fa-shopping-cart"></i>Add To Cart
                </button>
            </div>
        `;
    };

    const displaySearchResults = (books) => {
        const resultsGrid = document.getElementById('results-grid');
        if (!resultsGrid) return;

        resultsGrid.innerHTML = '';

        if(books.length === 0){
            resultsGrid.innerHTML = '<p class="no-results">No books found. Try another search.</p>';
            return;
        }

        const booksGrid = document.createElement('div');
        booksGrid.className = 'search-books-grid';
        
        books.forEach(book => {
            const bookCardHTML = createBookCard(book);
            booksGrid.innerHTML += bookCardHTML;
        });
        
        resultsGrid.appendChild(booksGrid);
    };

    return {
        init,
        handleSearch,
        searchBooks
    };
})();