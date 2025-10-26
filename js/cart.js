export const CartModule = (() => {
    const STORAGE_KEY = 'books_cart'; 
    let cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    const save = () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        updateCartCount();
        if (window.location.pathname.includes('cart.html')) {
            renderCart();
        }
    };

    const getCart = () => [...cart];
    
    const add = (book) => {
        console.log('Добавляемая книга:', book);
        const existingBook = cart.find(item => item.id == book.id);
        
        if (existingBook) {
            existingBook.quantity = (existingBook.quantity || 1) + 1;
        } else {
            cart.push({
                ...book,
                quantity: 1
            });
        }
        save();
    };

    const remove = (id) => {
        cart = cart.filter(item => item.id != id);
        save();
    };

    const updateQuantity = (id, change) => {
        const item = cart.find(item => item.id == id);
        if (item) {
            const newQuantity = (item.quantity || 1) + change;
            if (newQuantity > 0) {
                item.quantity = newQuantity;
            } else {
                remove(id);
                return;
            }
            save();
        }
    };

    const count = () => {
        return cart.reduce((total, item) => total + (item.quantity || 1), 0);
    };

    const getTotalPrice = () => {
        return cart.reduce((total, item) => {
        const price = parseFloat(item.price) || 0;
        const quantity = parseInt(item.quantity) || 1;
        return total + (price * quantity);
    }, 0);
    };

    const updateCartCount = () => {
        const countIcons = document.querySelectorAll('.count-iconn');
        const cartCountText = document.querySelector('.cart-count');
        const totalCount = count();
        
        countIcons.forEach(icon => {
            icon.textContent = totalCount > 0 ? totalCount : '';
            icon.style.display = totalCount > 0 ? 'inline-block' : 'none';
        });
        
        if (cartCountText) {
            cartCountText.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'}`;
        }
    };

    const renderCart = async () => {
        const cartItemsContainer = document.querySelector('.cart-items');
        if (!cartItemsContainer) return;

        const subtotal = getTotalPrice();
        const shipping = subtotal > 472.02 ? 0 : 80;
        const total = subtotal + shipping;
        

        const subtotalElement = document.querySelector('.summary-row .sumrow');
        const totalElement = document.querySelector('.summary-row.total span:last-child');
        const shippingE = document.querySelector('.summary-row .ship');

        if (shipping === 0) {
        shippingE.textContent = 'FREE';
        } else {
        shippingE.textContent = `$${shipping.toFixed(2)}`;
        }
        if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
        if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <p>Your cart is empty</p>
                    <a href="explore.html" class="continue-shopping">Continue Shopping</a>
                </div>
            `;
        } else {
            cartItemsContainer.innerHTML = await cart.map(item => `
                <div class="cart-item" data-id="${item.id}">
                    <img src="${item.image}" alt="${item.title}" class="item-image">
                    
                    <div class="item-details">
                        <div class="title-price">
                            <h3 class="item-title">${item.title}</h3>
                            <div class="trash-title">
                                <div class="item-price">$${item.price}</div>
                                <div class="trash" data-id="${item.id}">
                                    <i class="fas fa-trash-can"></i>
                                </div>
                            </div>
                        </div>
                        <p class="item-author">${item.author}</p>
                        <div class="book-rating">${'<i class="fas fa-star"></i>'.repeat(item.rating)}
                       </div>
                        
                        <div class="quantity-controls">
                            <button class="quantity-btn minus" data-id="${item.id}">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn plus" data-id="${item.id}">+</button>
                        </div>
                        
                    </div>
                </div>
            `).join('');

            addCartEventListeners();
        }
    };

    const addCartEventListeners = () => {
        document.querySelectorAll('.trash').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                remove(id);
            });
        });

        document.querySelectorAll('.quantity-btn.plus').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                updateQuantity(id, 1);
            });
        });

        document.querySelectorAll('.quantity-btn.minus').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                updateQuantity(id, -1);
            });
        });
    };

    const init = () => {
        updateCartCount();
        if (window.location.pathname.includes('cart.html')) {
            renderCart();
        }
    };

    return { 
        getCart, 
        add, 
        remove, 
        updateQuantity,
        count, 
        getTotalPrice,
        init
    };
})();