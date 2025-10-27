import { createBookCard } from "./bookcard.js";
import { SELECTORS } from "./const.js";

export const SearchModule = (() => {
    let searchInput = null;
    let books = []; 

    const init = (booksData) => { 
        books = booksData; 
        setupSearch();
    };


    const setupSearch = () => {
        searchInput = document.querySelector(SELECTORS.SEARCH_INPUT);
        
        createResultsContainer();
        document.querySelector(SELECTORS.SEARCH_RESULT).style.display = 'none';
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
        const backButton = document.querySelector(SELECTORS.BACK_TO_MAIN);
        if (backButton) {
            backButton.addEventListener('click', function() {
                document.querySelector(SELECTORS.MAIN_CONTENT).style.display = 'block';
                document.querySelector(SELECTORS.SEARCH_RESULT).style.display = 'none';
                if (searchInput) {
                    searchInput.value = ''; 
                }
            });
        }
    };

    const createResultsContainer = () => {
        if(document.querySelector(SELECTORS.SEARCH_RESULT)){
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
        const footer = document.querySelector(SELECTORS.FOOTER);
        document.body.insertBefore(searchResult, footer);
    };

    const handleSearch = (searchTerm) => {
        const mainContent = document.querySelector(SELECTORS.MAIN_CONTENT);

        if(!searchTerm.trim()){
            mainContent.style.display='block';
            const searchResult = document.querySelector(SELECTORS.SEARCH_RESULT);
            if (searchResult) {
                searchResult.style.display = 'none';
            }
            return;

       
        }
        createResultsContainer();
        document.querySelector(SELECTORS.SEARCH_RESULT).style.display='block';
        mainContent.style.display = 'none';

        document.querySelector(SELECTORS.RESULTS_GRID).innerHTML = '<div class="loading-books">Searching...</div>';
        const foundBooks = searchBooks(searchTerm);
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
                foundBooks.push(book);
                uniqueIds.add(book.id);
            }
        });
        
        return foundBooks;
    };

    const displaySearchResults = (foundBooks) => {
        const resultsGrid = document.querySelector(SELECTORS.RESULTS_GRID);
        resultsGrid.innerHTML = '';

        if(foundBooks.length === 0){
            resultsGrid.innerHTML = '<p class="no-results">No books found. Try another search.</p>';
            return;
        }

    const booksGrid = document.createElement('div');
    booksGrid.className = 'search-books-grid';
    booksGrid.style.display = 'grid';
    booksGrid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(250px, 1fr))';
    booksGrid.style.gap = '20px';
    booksGrid.style.padding = '20px';
    
    booksGrid.innerHTML = foundBooks.map(book => createBookCard(book)).join('');
    
    resultsGrid.appendChild(booksGrid);
    };

    return {
        init,
        handleSearch,
        searchBooks
    };
})();