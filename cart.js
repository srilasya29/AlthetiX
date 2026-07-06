const cartItemsContainer =
document.getElementById("cart-items");

const totalElement =
document.getElementById("cart-total");

const cartCount =
document.getElementById("cart-count");

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

/* ===================
   UPDATE COUNT
=================== */

function updateCartCount()
{
    let count = 0;

    cart.forEach(item => {
        count += item.quantity || 1;
    });

    cartCount.textContent = count;
}

/* ===================
   SAVE
=================== */

function saveCart()
{
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
}

/* ===================
   TOTAL
=================== */

function calculateTotal()
{
    let total = 0;

    cart.forEach(item => {

        total +=
        item.price *
        (item.quantity || 1);

    });

    totalElement.textContent =
    "$" + total.toFixed(2);
}

/* ===================
   RENDER
=================== */

function renderCart()
{
    cartItemsContainer.innerHTML = "";

    if(cart.length === 0)
    {
        cartItemsContainer.innerHTML =
        "<h2>Your cart is empty.</h2>";

        totalElement.textContent = "$0";

        return;
    }

    cart.forEach(item => {

        const div =
        document.createElement("div");

        div.classList.add("cart-item");

        div.innerHTML = `

        <img src="${item.image}">

        <div class="cart-info">

            <h3>${item.name}</h3>

            <p class="cart-price">
                $${item.price}
            </p>

        </div>

        <div class="quantity-controls">

            <button onclick="decreaseQuantity(${item.id})">
            -
            </button>

            <span>
            ${item.quantity || 1}
            </span>

            <button onclick="increaseQuantity(${item.id})">
            +
            </button>

        </div>

        <button
        class="remove-btn"
        onclick="removeItem(${item.id})">

        Remove

        </button>

        `;

        cartItemsContainer.appendChild(div);

    });

    calculateTotal();

    updateCartCount();
}

function increaseQuantity(id)
{
    const item =
    cart.find(item => item.id === id);

    item.quantity =
    (item.quantity || 1) + 1;

    saveCart();

    renderCart();
}

function decreaseQuantity(id)
{
    const item =
    cart.find(item => item.id === id);

    if((item.quantity || 1) > 1)
    {
        item.quantity--;
    }

    saveCart();

    renderCart();
}

function removeItem(id)
{
    cart =
    cart.filter(
    item => item.id !== id
    );

    saveCart();

    renderCart();
}

renderCart();