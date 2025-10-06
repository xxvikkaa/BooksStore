document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('.search-input');

    createResultsCont();
    document.getElementById('search-result').style.display = 'none';
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            handleSearch(this.value);
        });
    }
    
    const backButton = document.getElementById('back-to-main');
    if (backButton) {
        backButton.addEventListener('click', function() {
            document.getElementById('main-content').style.display = 'block';
            document.getElementById('search-result').style.display = 'none';
            searchInput.value = ''; 
        });
    }

    function createResultsCont(){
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
    }

    function handleSearch(searchTerm){
        const mainContent = document.getElementById('main-content');

        if(!searchTerm.trim()){
            mainContent.style.display='block';
            const searchResult = document.getElementById('search-result');
            if (searchResult) {
                searchResult.style.display = 'none';
            }
            return;
        }

        const foundBooks = SearchBooks(searchTerm);
        createResultsCont();
        document.getElementById('search-result').style.display = 'block';
        mainContent.style.display = 'none';
        displaySearchResults(foundBooks);
    }

    function SearchBooks(searchTerm){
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
    }

    function createBookCard(book) {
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
            <button class="add-cart-btn" onclick="addToCart(${book.id})">
                <i class="fas fa-shopping-cart"></i>Add To Cart
            </button>
        `;
        return bookCard;
    }

    function displaySearchResults(books){
        const resultsGrid = document.getElementById('results-grid');
        resultsGrid.innerHTML = '';

        if(books.length === 0){
            resultsGrid.innerHTML = '<p class="no-results">No books found. Try another search.</p>';
            return;
        }

        const booksContainer = document.createElement('div');
        booksContainer.className = 'books-grid';
        
        books.forEach(bookCard => {
            booksContainer.appendChild(bookCard);
        });
        
        resultsGrid.appendChild(booksContainer);
    }
});