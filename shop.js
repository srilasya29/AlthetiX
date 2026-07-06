/* =========================
   PRODUCT DATABASE
========================= */

const params =
new URLSearchParams(window.location.search);

const selectedCategory =
params.get("category");

const products = [
{
    id:1,
    name:"Kashmir Willow Bat",
    category:"cricket",
    price:89,
    rating:4.5,
    image:"https://images.unsplash.com/photo-1624880357913-a8539238245b",
    description:"Durable cricket bat for beginners."
},
{
    id:2,
    name:"English Willow Bat",
    category:"cricket",
    price:149,
    rating:4.9,
    image:"https://images.unsplash.com/photo-1626248801379-51a0748a5f96",
    description:"Premium professional cricket bat."
},
{
    id:3,
    name:"Football Boots",
    category:"football",
    price:99,
    rating:4.8,
    image:"https://images.unsplash.com/photo-1511886929837-354d827aae26",
    description:"High-performance football boots."
},
{
    id:4,
    name:"Match Football",
    category:"football",
    price:39,
    rating:4.4,
    image:"https://images.unsplash.com/photo-1553778263-73a83bab9b0c",
    description:"Official size match football."
},
{
    id:5,
    name:"Basketball",
    category:"basketball",
    price:35,
    rating:4.6,
    image:"https://images.unsplash.com/photo-1546519638-68e109498ffc",
    description:"Indoor and outdoor basketball."
},
{
    id:6,
    name:"Basketball Shoes",
    category:"footwear",
    price:129,
    rating:4.9,
    image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    description:"Professional court shoes."
},
{
    id:7,
    name:"Badminton Racket",
    category:"badminton",
    price:99,
    rating:4.8,
    image:"https://images.unsplash.com/photo-1613918431703-aa508b45dcf5",
    description:"Lightweight graphite racket."
},
{
    id:8,
    name:"Tennis Racket",
    category:"tennis",
    price:149,
    rating:4.7,
    image:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcR7gHnFlLCBiwIRDILSf3QDiR_Bg0KO4fHCtedb5i2hBQ9-kJFGWG7lCI425FR8OPGntkXJfFnrgs5BEbJB1wVVm6iNuDuUEPd1iyCwMA3otYd1iTr4QueAMco",
    description:"Premium tennis racket."
},
{
    id:9,
    name:"Swimming Goggles",
    category:"swimming",
    price:25,
    rating:4.5,
    image:"https://images.unsplash.com/photo-1600965962361-9035dbfd1c50",
    description:"Anti-fog swimming goggles."
},
{
    id:10,
    name:"Dumbbells",
    category:"gym",
    price:79,
    rating:4.8,
    image:"https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    description:"Adjustable dumbbell set."
},
{
    id:11,
    name:"Training Hoodie",
    category:"sportswear",
    price:55,
    rating:4.7,
    image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7",
    description:"Premium athletic hoodie."
},
{
    id:12,
    name:"Running Shoes",
    category:"footwear",
    price:119,
    rating:4.9,
    image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    description:"Comfortable running shoes."
}
];

/* =========================
   DOM ELEMENTS
========================= */

const productsContainer =
document.getElementById("products-container");

const searchInput =
document.getElementById("searchInput");

const categoryFilter =
document.getElementById("categoryFilter");

const sortFilter =
document.getElementById("sortFilter");

const cartCount =
document.getElementById("cart-count");

const toast =
document.getElementById("toast");

/* =========================
   LOCAL STORAGE
========================= */

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

/* =========================
   UPDATE CART COUNT
========================= */

function updateCartCount()
{
    let count = 0;

    cart.forEach(item => {
        count += item.quantity || 1;
    });

    cartCount.textContent = count;
}

updateCartCount();

/* =========================
   TOAST
========================= */

function showToast(message)
{
    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    },2000);
}

/* =========================
   RENDER PRODUCTS
========================= */

function renderProducts(productList)
{
    productsContainer.innerHTML = "";

    productList.forEach(product => {

        const card = document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `
        
        <img src="${product.image}"
        class="product-image">

        <div class="product-info">

        <p class="product-category">
        ${product.category}
        </p>

        <h3 class="product-name">
        ${product.name}
        </h3>

        <p class="product-description">
        ${product.description}
        </p>

        <div class="product-rating">
        ⭐ ${product.rating}
        </div>

        <div class="product-price">
        $${product.price}
        </div>

        <div class="product-actions">

        <button class="cart-btn"
        onclick="addToCart(${product.id})">
        Add To Cart
        </button>

        <button class="wishlist-card-btn"
        onclick="addToWishlist(${product.id})">
        ❤
        </button>

        </div>

        </div>
        `;

        productsContainer.appendChild(card);

    });
}

/* =========================
   ADD TO CART
========================= */

function addToCart(id)
{
    const product =
    products.find(
    item => item.id === id
    );

    const existing =
    cart.find(
    item => item.id === id
    );

    if(existing)
    {
        existing.quantity++;
    }
    else
    {
        cart.push({
            ...product,
            quantity:1
        });
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    showToast("Added To Cart");
}

/* =========================
   WISHLIST
========================= */

function addToWishlist(id)
{
    const product =
    products.find(item => item.id === id);

    const exists =
    wishlist.some(item => item.id === id);

    if(!exists)
    {
        wishlist.push(product);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

        renderWishlist();

        showToast("Added To Wishlist");
    }
}

/* =========================
   WISHLIST SIDEBAR
========================= */

const wishlistBtn =
document.getElementById("wishlist-btn");

const wishlistSidebar =
document.getElementById("wishlist-sidebar");

const closeWishlist =
document.getElementById("closeWishlist");

const wishlistItems =
document.getElementById("wishlist-items");

wishlistBtn.addEventListener(
"click",
() => {
wishlistSidebar.classList.add("active");
});

closeWishlist.addEventListener(
"click",
() => {
wishlistSidebar.classList.remove("active");
});

function renderWishlist()
{
    wishlistItems.innerHTML = "";

    wishlist.forEach(item => {

        const div =
        document.createElement("div");

        div.style.marginBottom = "20px";

        div.innerHTML = `
        <h4>${item.name}</h4>
        <p>$${item.price}</p>
        `;

        wishlistItems.appendChild(div);

    });
}

renderWishlist();

/* =========================
   SEARCH
========================= */

searchInput.addEventListener(
"input",
filterProducts
);

/* =========================
   FILTER
========================= */

categoryFilter.addEventListener(
"change",
filterProducts
);

sortFilter.addEventListener(
"change",
filterProducts
);

function filterProducts()
{
    let filtered =
    [...products];

    const searchValue =
    searchInput.value.toLowerCase();

    filtered =
    filtered.filter(product =>
    product.name
    .toLowerCase()
    .includes(searchValue));

    const category =
    categoryFilter.value;

    if(category !== "all")
    {
        filtered =
        filtered.filter(product =>
        product.category === category);
    }

    const sort =
    sortFilter.value;

    if(sort === "priceLow")
    {
        filtered.sort(
        (a,b)=>a.price-b.price
        );
    }

    if(sort === "priceHigh")
    {
        filtered.sort(
        (a,b)=>b.price-a.price
        );
    }

    if(sort === "rating")
    {
        filtered.sort(
        (a,b)=>b.rating-a.rating
        );
    }

    renderProducts(filtered);
}

/* =========================
   INITIAL RENDER
========================= */

if(selectedCategory)
{
    categoryFilter.value =
    selectedCategory;

    filterProducts();
}
else
{
    renderProducts(products);
}