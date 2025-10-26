import { BookAPI } from './api.js';

//создание карточки одной книги
export function createBookCard(book) {
    return `
        <li class="book-card">
            <img src="${book.image}" alt="${book.title}" class="book-image">
            <h3 class="book-title">${book.title}</h3>
            <div class="book-details">
                <span class="book-author">${book.author} • </span>
                <div class="book-rating">
                ${'<i class="fas fa-star"></i>'.repeat(book.rating)}
            </div>
            </div>
            <p class="book-description">${book.description}</p>
            <button class="add-cart-btn" data-book-id="${book.id}">
                <i class="fas fa-shopping-cart"></i>Add To Cart
            </button>
        </li>
    `;
}

export async function renderBooksToContainer(container) {  
    const books = await BookAPI.getBooks();  
    container.innerHTML = books.map(book => createBookCard(book)).join('');
}

export async function renderAllBooks() {  
    const containers = document.querySelectorAll('.books-grid');
    
    for (let container of containers) {
        await renderBooksToContainer(container);  
    }
}

document.addEventListener('DOMContentLoaded', function() {
    renderAllBooks();  
});