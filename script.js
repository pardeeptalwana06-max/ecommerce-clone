
let products = [
    {
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30b?w=500"
    },
    {
        name: "Smart Watch",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        name: "Running Shoes",
        price: 2499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        name: "Camera",
        price: 8999,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    }
];

let cart = 0;

function displayProducts(items) {
    let container = document.getElementById("productContainer");

    container.innerHTML = "";

    items.forEach((product) => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>
                <button onclick="addToCart()">
                    Add To Cart
                </button>
            </div>
        `;
    });
}

function addToCart() {
    cart++;

    document.getElementById("cartCount").innerText = cart;
}

function searchProducts() {
    let input = document.getElementById("searchInput")
        .value.toLowerCase();

    let filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(input)
    );

    displayProducts(filteredProducts);
}

function scrollToProducts() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

displayProducts(products);
