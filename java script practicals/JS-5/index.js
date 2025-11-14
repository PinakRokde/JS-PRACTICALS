let cart = [];
const TAX_RATE = 0.06; 

function addToCart(productName, price) {
    const qtyInput = document.getElementById(`${productName}-qty`);
    const quantity = parseInt(qtyInput.value);
    
    if (quantity <= 0) {
        alert('Please select a quantity greater than 0');
        return;
    }
    
    // Check if item already exists in cart
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: quantity
        });
    }
    
    // Reset quantity input
    qtyInput.value = 0;
    
    updateCartDisplay();
    calculateBill();
}

function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    updateCartDisplay();
    calculateBill();
}

function updateCartDisplay() {
    const cartItemsDiv = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>Your cart is empty</p>';
        return;
    }
    
    let cartHTML = '';
    cart.forEach(item => {
        const itemTotal = (item.price * item.quantity).toFixed(2);
        cartHTML += `
            <div class="cart-item">
                <span>${item.name} x${item.quantity}</span>
                <span>₹${itemTotal}</span>
                <button onclick="removeFromCart('${item.name}')" style="background: #f44336; color: white; border: none; padding: 0.25rem 0.5rem; border-radius: 4px; cursor: pointer;">Remove</button>
            </div>
        `;
    });
    
    cartItemsDiv.innerHTML = cartHTML;
}

function calculateBill() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * TAX_RATE;
    let total = subtotal + tax;
    
    if (discount > 0) {
        total = total * (1 - discount);
    }
    
    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('tax').textContent = tax.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);
}

function clearCart() {
    cart = [];
    updateCartDisplay();
    calculateBill();
}
function applyPromoCode() {
    const input = document.getElementById('promo-code-input').value.trim().toLowerCase();
    const promoMessage = document.getElementById('promo-message');
    
    if (input === 'yo get it') {
        discount = 0.17; // 17% discount now
        promoMessage.style.color = 'green';
        promoMessage.textContent = 'Promo code applied! You got 17% off.';
    } else {
        discount = 0;
        promoMessage.style.color = 'red';
        promoMessage.textContent = 'Invalid promo code.';
    }
    
    calculateBill();
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = document.getElementById('total').textContent;
    alert(`Thank you for your purchase! Total: ₹${total}`);
    clearCart();
}

// Initialize display
updateCartDisplay();
calculateBill();