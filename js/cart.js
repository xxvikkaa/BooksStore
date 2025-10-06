// 1. БАЗА ДАННЫХ КНИГ
let books = [
    {
        id: 1,
        title: "Cooking Made Easy",
        author: "Emily Clark", 
        price: 14.99,
        image: "images/b1.svg",
        description: "Simple and delicious recipes for everyday cooking.",
        rating: 4
    },
    {
        id: 2,
        title: "Mystery of the Island",
        author: "Jane Smith",
        price: 9.99, 
        image: "images/b2.svg",
        description: "A gripping mystery novel that keeps you guessing till the end.",
        rating: 4
    },
    {
        id: 3,
        title: "Shadows of Doubt",
        author: "Emma Watson",
        price: 12.99,
        image: "images/b3.svg", 
        description: "A detective novel filled with twists and unexpected turns.",
        rating: 4
    },
    {
        id: 4,
        title: "Taste of Italy", 
        author: "Gina Rossi",
        price: 11.99,
        image: "images/b4.svg",
        description: "Authentic Italian recipes to bring the flavors of Italy home.",
        rating: 4
    }
];

let cart = [];

function addToCart(bookId) {    
    let foundBook = books.find(function(b) {
        return b.id === bookId;
    });
    
    if (foundBook) {
        cart.push(foundBook);        
        updateCartCounter();
        saveCart();
        
        alert('Книга "' + foundBook.title + '" добавлена в корзину!');
    } else {
        console.log("Книга с id", bookId, "не найдена!");
    }
}

function updateCartCounter() {
    let counticon = document.querySelector('.count-iconn');
    if(counticon){
        counticon.textContent = cart.length ;
    }

    let counter = document.querySelector('.cart-count');
    if (counter) {
        counter.textContent = cart.length + " items";
        console.log("Счётчик обновлён:", cart.length, "items");
    } else {
        console.log("Счётчик не найден!");
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    let savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        console.log("Корзина загружена:", cart.length, "книг");
        updateCartCounter();
        renderCart(); 
         OrderSummary();
    }
}

document.addEventListener('DOMContentLoaded', function() {
    console.log("Страница загружена, загружаем корзину...");
    loadCart();
});

function renderCart() {
    let cartContainer = document.querySelector('.cart-items');
    
    if (!cartContainer) {
        let allContainers = document.querySelectorAll('[class*="cart"]');
        return;
    }
    
    cartContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<div class="empty-cart">🛒 Корзина пуста</div>';
        return;
    }
    
    
    cart.forEach(function(book, index) {
        if (!book.title || !book.image || !book.price) {
            return;
        }
        
        let bookHTML = `
            <div class="cart-item">
                <img src="${book.image}" alt="${book.title}" class="item-image">
                <div class="item-details">
                    <div class="title-price">
                        <h3 class="item-title">${book.title}</h3>
                        <div class="trash-title">
                            <div class="item-price">$${book.price}</div>
                            <div class="trash" onclick="removeFromCart(${index})">
                                <i class="fas fa-trash-can"></i>
                            </div>
                        </div>
                    </div>
                    <p class="item-author">${book.author}</p>
                    <span class="book-rating">${'⭐'.repeat(book.rating || 4)}</span>
                </div>
            </div>
        `;        
        cartContainer.innerHTML += bookHTML;
    });
     OrderSummary();
    
}

function removeFromCart(bookIndex) {
    console.log("индекс книги для удаления:", bookIndex);
    if (bookIndex >= 0 && bookIndex < cart.length) {
        let removedBook = cart[bookIndex];
        cart.splice(bookIndex, 1);

        updateCartCounter();
        saveCart();
        renderCart();
        OrderSummary()
        alert("Книга '" + removedBook.title + "' удалена из корзины!");
        
    } else {
       
        alert("Ошибка: книга не найдена в корзине!");
    }
    
}

function OrderSummary(){
    let subtotal = 0;
    cart.forEach(function(book){
        subtotal +=book.price;
    });

    let subtotalE = document.querySelector('.sumrow');
    let total = document.querySelector('.sumtot');

    if(subtotalE){
        subtotalE.textContent='$' + subtotal.toFixed(2);
    }

    if(total){
        let t= subtotal+80;
        total.textContent='$'+t.toFixed(2);
    }


}