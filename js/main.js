import { CartModule } from './cart.js';
import { DataModule } from './data.js';
import { SearchModule } from './search.js';
import { CarouselModule } from './carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    CartModule.init();    
    CarouselModule.init();

    const books = DataModule.getBooks();
    SearchModule.init(books);
    
    addAddToCartListeners();
});

function addAddToCartListeners() {
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-cart-btn') || 
    e.target.closest('.add-cart-btn')) {
            
            const button = e.target.classList.contains('add-cart-btn')  
                ? e.target 
                : e.target.closest('.add-cart-btn');
            
            const bookId = parseInt(button.dataset.bookId);
            const books = DataModule.getBooks();
            const book = books.find(b => b.id === bookId);
            
            if (book) {
                CartModule.add(book);
                
                showAddToCartAnimation(button);
            }
        }
    });
}

