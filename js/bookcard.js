import { DataModule } from './data.js';

//создание карточки одной книги
export function createBookCard(book) {
    return `
        <li class="book-card">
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
        </li>
    `;
}

export function renderBooksToContainer(container) {
    const books = DataModule.getBooks();
    container.innerHTML = books.map(book => createBookCard(book)).join('');
}

export function renderAllBooks() {
    const containers = document.querySelectorAll('.books-grid');
    containers.forEach(container => {
        renderBooksToContainer(container);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    renderAllBooks();
});