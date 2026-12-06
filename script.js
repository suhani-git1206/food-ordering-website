
// Food Items
const foods = [
    {
        id: 1,
        name: "Pizza",
        price: 199,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        id: 2,
        name: "Burger",
        price: 99,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 3,
        name: "Pasta",
        price: 149,
        image:  "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500"
    },
    {
        id: 4,
        name: "Sandwich",
        price: 79,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },
    {
        id: 5,
        name: "French Fries",
        price: 89,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        id: 6,
        name: "Momos",
        price: 119,
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500"
    }
];

// Shopping Cart
let cart = [];

// Display Food Items
function displayFoods() {

    const container = document.getElementById("food-container");

    container.innerHTML = "";

    foods.forEach(food => {

        container.innerHTML += `
            <div class="food-card">

                <img src="${food.image}"
                     alt="${food.name}"
                     onerror="this.style.display='none'">

                <h3>${food.name}</h3>

                <p>Price: ₹${food.price}</p>

                <button onclick="addToCart(${food.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}

// Add Food to Cart
function addToCart(id) {

    const item = foods.find(food => food.id === id);

    const existingItem = cart.find(food => food.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    displayCart();
}

// Display Cart Items
function displayCart() {

    const cartContainer = document.getElementById("cart-items");

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(item => {

        cartContainer.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <div class="quantity">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    ${item.quantity}

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                </div>

                <p>₹${item.price * item.quantity}</p>

                <button class="remove-btn"
                        onclick="removeItem(${item.id})">
                    Remove
                </button>

            </div>
        `;
    });

    calculateTotal();
}

// Change Quantity
function changeQuantity(id, change) {

    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(id);
        return;
    }

    displayCart();
}

// Remove Item
function removeItem(id) {

    cart = cart.filter(food => food.id !== id);

    displayCart();
}

// Calculate Total
function calculateTotal() {

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    document.getElementById("total").innerText = total;
}

// Place Order
function placeOrder() {

    if (cart.length === 0) {
        alert("Please add some food to your cart!");
        return;
    }

    let total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    alert("Your order has been placed successfully! Total: ₹" + total);

    cart = [];

    displayCart();
}

// Display Food Menu When Page Loads
displayFoods();
