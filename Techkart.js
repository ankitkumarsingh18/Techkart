

const products = [

    {
        id: 1,
        name: "boAt Rockerz 450",
        price: 1299,
        category: "headphone",
        image: "./hh4.jpg",
        rating: 4.5,
        description: "Bluetooth on-ear headphones",
        stock: 10
    },

    {
        id: 2,
        name: "Sony WH-CH520",
        price: 4999,
        category: "headphone",
        image: "./hh8.jpg",
        rating: 4.4,
        description: "Wireless headphones, 50hr battery",
        stock: 10
    },
    {
        id: 3,
        name: "JBL Tune 760NC",
        price: 5999,
        category: "headphone",
        image: "./headphone4.jpg",
        rating: 4.3,
        description: "Noise cancelling headphones",
        stock: 0
    },
    {
        id: 4,
        name: "Noise Two",
        price: 1999,
        category: "headphone",
        image: "./headphone5.jpg",
        rating: 3.8,
        description: "Lightweight wireless headphones",
        stock: 20
    },
    {
        id: 5,
        name: "boAt Nirvana",
        price: 2499,
        category: "headphone",
        image: "./headphone6.jpg",
        rating: 4.2,
        description: "Premium over-ear headphones",
        stock: 10
    },
    {
        id: 6,
        name: "Zebronics Thunder",
        price: 699,
        category: "headphone",
        image: "./headphone7.jpg",
        rating: 4.0,
        description: "Budget wireless headphones",
        stock: 12
    },
    {
        id: 7,
        name: "Sony WH-XB910N",
        price: 9999,
        category: "headphone",
        image: "./headphone9.jpg",
        rating: 4.6,
        description: "Extra bass noise cancelling",
        stock: 8
    },
    {
        id: 8,
        name: "Boult Audio",
        price: 1199,
        category: "headphone",
        image: "./hh8.jpg",
        rating: 3.9,
        description: "Wireless headphones with mic",
        stock: 1
    },

    {
        id: 11,
        name: "iPhone 11",
        price: 29999,
        category: "mobile",
        image: "./hh9.jpg",
        rating: 4.4,
        description: "Older generation iPhone",
        stock: 1
    },
    {
        id: 12,
        name: "iPhone 17 Pro",
        price: 134900,
        category: "mobile",
        image: "./phone2.jpg",
        rating: 4.8,
        description: "Latest iPhone",
        stock: 10
    },

    {
        id: 21,
        name: "Sony Alpha ZV-E10",
        price: 62990,
        category: "camera",
        image: "./c2.jpg",
        rating: 4.7,
        description: "Mirrorless vlogging camera",
        stock: 7
    },
    {
        id: 22,
        name: "Canon EOS R50",
        price: 67995,
        category: "camera",
        image: "./camera2.jpg",
        rating: 4.6,
        description: "Compact mirrorless camera",
        stock: 3
    },
    {
        id: 23,
        name: "Sony Alpha ZV-E10 (Kit)",
        price: 69990,
        category: "camera",
        image: "./camera4.jpg",
        rating: 4.7,
        description: "ZV-E10 with kit lens",
        stock: 3
    },
    {
        id: 24,
        name: "Nikon Z50",
        price: 74950,
        category: "camera",
        image: "./camera6.jpg",
        rating: 4.5,
        description: "Mirrorless camera with 4K video",
        stock: 6
    },

    {
        id: 31,
        name: "Fila Running Shoes",
        price: 1999,
        category: "shoes",
        image: "./hh3.jpg",
        rating: 4.5,
        description: "Men's running shoes",
        stock: 10
    },
    {
        id: 32,
        name: "Men's Sports Shoes",
        price: 2299,
        category: "shoes",
        image: "./hh6.jpg",
        rating: 4.2,
        description: "Men's sports shoes",
        stock: 13
    },
    {
        id: 33,
        name: "Puma Shoes",
        price: 2599,
        category: "shoes",
        image: "./ss3.jpg",
        rating: 4.4,
        description: "Men's casual shoes",
        stock: 4
    },
    {
        id: 34,
        name: "Men's Sneakers",
        price: 1799,
        category: "shoes",
        image: "./ss2.jpg",
        rating: 4.1,
        description: "Men's everyday sneakers",
        stock: 4
    },
    {
        id: 35,
        name: "Women's Heels",
        price: 1499,
        category: "shoes",
        image: "./ss1.jpg",
        rating: 4.3,
        description: "Women's party wear heels",
        stock: 4
    }
];

const search = document.getElementById("searchbar");
const searchBtn = document.getElementById("search-btn");
const container = document.getElementById("product-container");
const navLinks = document.querySelectorAll(".nav-inner a");
const cartCount = document.getElementById("cart-count");

let selectedCategory = "all";
let cart = {};

const DEAL_MIN_RATING = 4.5;

function showProducts(list) {
    if (list.length === 0) {
        container.innerHTML = "<p>No products found</p>";
        return;
    }

    container.innerHTML = list.map((item) => {
        const outOfStock = item.stock === 0;
        return `
        <div class="product-card">
            <img src="${item.image}" alt="${item.name}" class="card-img">

            <div class="card-body">
                <p class="product-name">${item.name}</p>
                <span class="product-category">${item.category}</span>

                <div class="card-footer">
                    <h3 class="product-price">₹${item.price.toLocaleString("en-IN")}</h3>
                    <button class="cardbtn" data-id="${item.id}" ${outOfStock ? "disabled" : ""}>
                        ${outOfStock ? "Out of stock" : "Add to Cart"}
                    </button>
                </div>
            </div>
        </div>`;
    }).join("");
}

function filterProducts() {
    const text = search.value.toLowerCase().trim();

    const filtered = products.filter((prd) => {
        let categoryMatch = true;
        if (selectedCategory === "deals") {
            categoryMatch = prd.rating >= DEAL_MIN_RATING;
        } else if (selectedCategory !== "all") {
            categoryMatch = prd.category.toLowerCase() === selectedCategory;
        }

        const searchMatch =
            prd.name.toLowerCase().includes(text) ||
            prd.description.toLowerCase().includes(text) ||
            prd.category.toLowerCase().includes(text);

        return categoryMatch && searchMatch;
    });

    showProducts(filtered);
}

navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
        if (this.dataset.category === "contact") return;

        e.preventDefault();
        selectedCategory = this.dataset.category;

        navLinks.forEach((l) => l.classList.remove("active"));
        this.classList.add("active");

        filterProducts();
    });
});

search.addEventListener("input", filterProducts);
searchBtn.addEventListener("click", filterProducts);

container.addEventListener("click", function (e) {
    const btn = e.target.closest(".cardbtn");
    if (!btn || btn.disabled) return;

    const id = Number(btn.dataset.id);
    const product = products.find((p) => p.id === id);
    const qty = cart[id] || 0;

    if (qty >= product.stock) return;

    cart[id] = qty + 1;
    cartCount.textContent = Object.values(cart).reduce((a, b) => a + b, 0);
});

showProducts(products);