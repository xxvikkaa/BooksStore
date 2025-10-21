import { BookAPI } from './api.js';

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

// Добавляем async к функции
export async function renderBooksToContainer(container) {  // ← ДОБАВИЛИ async
    const books = await BookAPI.getBooks();  // ← Теперь await работает
    container.innerHTML = books.map(book => createBookCard(book)).join('');
}

// И эту функцию тоже делаем async
export async function renderAllBooks() {  // ← ДОБАВИЛИ async
    const containers = document.querySelectorAll('.books-grid');
    
    // Ждем завершения всех рендеров
    for (let container of containers) {
        await renderBooksToContainer(container);  // ← ДОБАВИЛИ await
    }
}

document.addEventListener('DOMContentLoaded', function() {
    renderAllBooks();  // ← Теперь это асинхронная функция
});