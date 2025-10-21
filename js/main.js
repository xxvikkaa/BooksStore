import { CartModule } from './cart.js';
import { BookAPI } from './api.js';
import { SearchModule } from './search.js';
import { CarouselModule } from './carousel.js';

document.addEventListener('DOMContentLoaded', async () => {
    
    
    const books = await BookAPI.getBooks();
    CartModule.init();   
    SearchModule.init(books);
    CarouselModule.init(books);
    addAddToCartListeners(books);
});

async function addAddToCartListeners(books) {
    document.addEventListener('click', async (e) => {
        if (e.target.classList.contains('add-cart-btn') || 
    e.target.closest('.add-cart-btn')) {
            
            const button = e.target.classList.contains('add-cart-btn')  
                ? e.target 
                : e.target.closest('.add-cart-btn');
            
            const bookId = button.dataset.bookId;
            const book = books.find(b => b.id == bookId);
            console.log('🛒 Добавляем в корзину:', bookId, book);
            
            if (book) {
                CartModule.add(book);
                
                showAddToCartAnimation(button);
            }
        }
    });
}

