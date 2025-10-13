import { CarouselModule } from './carousel.js';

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
            timeoutId = setTimeout(() => {
                func.apply(this, args);
            }, delay);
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
        if(document.getElementById('search-result')){
            return;
        }
         
        const searchResult = document.createElement('div');
        searchResult.id ='search-result';
        searchResult.className='search-result-cont';

        searchResult.innerHTML=`
        <div class="search-header">
            <button id="back-to-main" class="back-button">← Back to main page</button>
            <h2>Search Results</h2>
        </div>
        <div class="results-grid" id="results-grid">
            <!-- найденные книги -->
        </div>
        `;
        const footer = document.querySelector('.footer');
        document.body.insertBefore(searchResult, footer);
    };

    const handleSearch = (searchTerm) => {
        const mainContent = document.getElementById('main-content');

        if(!searchTerm.trim()){
            mainContent.style.display='block';
            const searchResult = document.getElementById('search-result');
            if (searchResult) {
                searchResult.style.display = 'none';
            }
            return;
        }

        const foundBooks = searchBooks(searchTerm);
        createResultsContainer();
        document.getElementById('search-result').style.display = 'block';
        mainContent.style.display = 'none';
        displaySearchResults(foundBooks);
    };

    const searchBooks = (searchTerm) => {
        const searchText = searchTerm.toLowerCase().trim();
        const foundBooks = [];
        const uniqueIds = new Set();

        books.forEach(book => {
            if (uniqueIds.has(book.id)) {
                return;
            }

            const title = book.title.toLowerCase();
            const author = book.author.toLowerCase();
            const description = book.description.toLowerCase();

            if(title.includes(searchText) || author.includes(searchText) || description.includes(searchText)){
                const bookCard = createBookCard(book);
                foundBooks.push(bookCard);
                uniqueIds.add(book.id);
            }
        });
        
        return foundBooks;
    };

    const createBookCard = (book) => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
            <img src="${book.image}" alt="${book.title}" class="book-image">
            <h3 class="book-title">${book.title}</h3>
            <div class="book-details">
                <span class="book-author">${book.author} • </span>
                <span class="book-rating">${'⭐️'.repeat(book.rating)}</span>
            </div>
            <p class="book-description">${book.description}</p>
            <button class="add-cart-btn" data-book-id="${book.id}">
                <i class="fas fa-shopping-cart"></i>Add To Cart
            </button>
        `;
        return bookCard;
    };

    const displaySearchResults = (books) => {
        const resultsGrid = document.getElementById('results-grid');
        resultsGrid.innerHTML = '';

        if(books.length === 0){
            resultsGrid.innerHTML = '<p class="no-results">No books found. Try another search.</p>';
            return;
        }

        const carouselContainer = document.createElement('div');
        carouselContainer.className = 'best-seller'; 
        const container = document.createElement('div');
        container.className = 'container';
        
        const carouselTrack = document.createElement('div');
        carouselTrack.className = 'carousel-track';
        
        books.forEach(bookCard => {
            carouselTrack.appendChild(bookCard);
        });
        
        container.appendChild(carouselTrack);
        carouselContainer.appendChild(container);
        resultsGrid.appendChild(carouselContainer);
        
        CarouselModule.init();
    };

    return {
        init,
        handleSearch,
        searchBooks
    };
})();