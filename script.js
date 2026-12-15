/* =========================================
   KANTINKU - SISTEM 3 KEDAI
   Universitas Widya Nusantara
========================================= */


/* =========================================
   DATA KEDAI / TENANT
========================================= */

const sellers = {
    jeje: {
        name: "Kedai Jeje",
        whatsapp: "6282358878157",
        description: "Burger, es kopi, dan minuman segar.",
        logo: "🍔",
        cover: "jeje.jpeg",
        color: "#f8e4d8"
    },

    ajd: {
        name: "Kedai AJD (Aurel Jeklin Dayat)",
        whatsapp: "6282293799716",
        description: "Kebab, jus mangga, matcha, dan camilan.",
        logo: "🍵",
        cover: "ajd.jpeg",
        color: "#e2ebdf"
    },

    gacor: {
        name: "Kedai Gacor",
        whatsapp: "6289507846837",
        description: "Mie pedas, mochi, dan nasi goreng.",
        logo: "🍜",
        cover: "gacor.jpeg",
        color: "#f5e5ce"
    }
};


/* =========================================
   DATA MENU MAKANAN
========================================= */

const foods = [

    // KEDAI JEJE

    {
        id: 1,
        name: "Chicken Burger",
        cat: "Makanan",
        price: 15000,
        rating: "4.8",
        img: "burger.jpeg",
        tenant: "jeje"
    },

    {
        id: 2,
        name: "Es Kopi",
        cat: "Minuman",
        price: 10000,
        rating: "4.9",
        img: "kopi.jpeg",
        tenant: "jeje"
    },

    {
        id: 3,
        name: "Fresh Mango",
        cat: "Minuman",
        price: 12000,
        rating: "4.8",
        img: "mangga.jpeg",
        tenant: "jeje"
    },


    // KEDAI AJD

    {
        id: 4,
        name: "Siomay Pentol Goreng",
        cat: "Camilan",
        price: 5000,
        rating: "4.8",
        img: "some.jpeg",
        tenant: "ajd"
    },

    {
        id: 5,
        name: "Kebab",
        cat: "Makanan",
        price: 15000,
        rating: "4.9",
        img: "kebab.jpeg",
        tenant: "ajd"
    },

    {
        id: 6,
        name: "Matcha",
        cat: "Minuman",
        price: 12000,
        rating: "4.8",
        img: "ice matcha.jpeg",
        tenant: "ajd"
    },


    // KEDAI GACOR

    {
        id: 7,
        name: "Mie Pedas",
        cat: "Makanan",
        price: 15000,
        rating: "4.9",
        img: "mie pedas.jpeg",
        tenant: "gacor"
    },

    {
        id: 8,
        name: "Mochi",
        cat: "Camilan",
        price: 8000,
        rating: "4.8",
        img: "mochi.jpeg",
        tenant: "gacor"
    },

    {
        id: 9,
        name: "Nasi Goreng",
        cat: "Makanan",
        price: 18000,
        rating: "4.9",
        img: "Nasi goreng.jpeg",
        tenant: "gacor"
    }

];


/* =========================================
   VARIABEL UTAMA
========================================= */

let cart = [];

let category = "Semua";

let selectedTenant = null;

let selectedQty = {};

const grid = document.getElementById("grid");

const search = document.getElementById("search");

const cats = document.getElementById("cats");

const sectionTitle =
    document.getElementById("sectionTitle") ||
    document.querySelector(".section h2");

const sectionSubtitle =
    document.getElementById("sectionSubtitle");


/* =========================================
   FORMAT RUPIAH
========================================= */

function rupiah(number) {
    return "Rp" + number.toLocaleString("id-ID");
}


/* =========================================
   GAMBAR FALLBACK
========================================= */

function imageFallback(name) {
    return "https://placehold.co/600x400/f0eee6/315b45?text=" +
        encodeURIComponent(name);
}


/* =========================================
   TAMPILKAN KEDAI FAVORIT
========================================= */

function renderStores() {

    selectedTenant = null;
    category = "Semua";

    const keyword = search.value.toLowerCase().trim();

    const storeIds = Object.keys(sellers).filter(tenantId => {

        const seller = sellers[tenantId];

        return seller.name.toLowerCase().includes(keyword) ||
               seller.description.toLowerCase().includes(keyword);

    });

    if (sectionTitle) {
        sectionTitle.textContent = "Kedai Favoritmu 🏪";
    }

    if (sectionSubtitle) {
        sectionSubtitle.textContent =
            "Pilih kedai dan temukan menu favoritmu.";
    }

    cats.style.display = "none";

    removeStoreHeader();

    if (storeIds.length === 0) {

        grid.innerHTML = `
            <div class="empty-menu">
                Kedai tidak ditemukan 😔
            </div>
        `;

        return;
    }

    grid.innerHTML = storeIds.map(tenantId => {

        const seller = sellers[tenantId];

        const menus = foods.filter(food =>
            food.tenant === tenantId
        );

        const coverImage = seller.cover || menus[0].img;

        return `
            <div class="store-card"
                 style="--store-color:${seller.color}">

                <div class="store-image">

                    <img
                        src="${coverImage}"
                        alt="${seller.name}"
                        onerror="this.onerror=null;this.src='${imageFallback(seller.name)}'"
                    >

                    <div class="store-logo"
                         style="background:${seller.color}">

                        ${seller.logo}

                    </div>

                </div>

                <div class="store-info">

                    <span class="store-tag">
                        🏪 TENANT KAMPUS
                    </span>

                    <h3>${seller.name}</h3>

                    <p>${seller.description}</p>

                    <div class="store-menu-count">
                        🍽️ ${menus.length} pilihan menu
                    </div>

                    <button
                        class="store-button"
                        onclick="openStore('${tenantId}')">

                        Jelajahi Kedai →

                    </button>

                </div>

            </div>
        `;

    }).join("");

}


/* =========================================
   HEADER DETAIL KEDAI
========================================= */

function createStoreHeader() {

    removeStoreHeader();

    const header = document.createElement("div");

    header.className = "store-detail-header";
    header.id = "storeHeader";

    header.innerHTML = `
        <button
            class="back-button"
            onclick="backToStores()">

            ← Kembali ke Kedai

        </button>

        <h2 id="storeTitle"></h2>

        <p id="storeDescription"></p>
    `;

    grid.parentElement.insertBefore(header, grid);

}


/* =========================================
   HAPUS HEADER DETAIL KEDAI
========================================= */

function removeStoreHeader() {

    const oldHeader = document.getElementById("storeHeader");

    if (oldHeader) {
        oldHeader.remove();
    }

}


/* =========================================
   BUKA KEDAI
========================================= */

function openStore(tenantId) {

    if (!sellers[tenantId]) return;

    selectedTenant = tenantId;

    category = "Semua";

    search.value = "";

    createStoreHeader();

    document.getElementById("storeTitle").textContent =
        sellers[tenantId].name;

    document.getElementById("storeDescription").textContent =
        sellers[tenantId].description;

    if (sectionTitle) {
        sectionTitle.textContent = "Menu Kedai 🍽️";
    }

    if (sectionSubtitle) {
        sectionSubtitle.textContent =
            "Pilih menu, atur jumlah, dan tambahkan ke keranjang.";
    }

    cats.style.display = "flex";

    document.querySelectorAll("#cats button").forEach(button => {

        button.classList.remove("active");

        if (button.dataset.cat === "Semua") {
            button.classList.add("active");
        }

    });

    renderStoreMenu();

}


/* =========================================
   KEMBALI KE PILIHAN KEDAI
========================================= */

function backToStores() {

    selectedTenant = null;

    category = "Semua";

    search.value = "";

    cats.style.display = "none";

    document.querySelectorAll("#cats button").forEach(button => {

        button.classList.remove("active");

        if (button.dataset.cat === "Semua") {
            button.classList.add("active");
        }

    });

    renderStores();

}


/* =========================================
   TAMPILKAN MENU DALAM KEDAI
========================================= */

function renderStoreMenu() {

    if (!selectedTenant) return;

    const keyword = search.value.toLowerCase().trim();

    const filteredFoods = foods.filter(food => {

        const matchTenant =
            food.tenant === selectedTenant;

        const matchCategory =
            category === "Semua" ||
            food.cat === category;

        const matchSearch =
            food.name.toLowerCase().includes(keyword);

        return matchTenant &&
               matchCategory &&
               matchSearch;

    });

    if (filteredFoods.length === 0) {

        grid.innerHTML = `
            <div class="empty-menu">
                Menu tidak ditemukan 😔
            </div>
        `;

        return;
    }

    grid.innerHTML = filteredFoods.map(food => {

        const qty = selectedQty[food.id] || 1;

        return `
            <div class="food-card">

                <div class="food-image">

                    <img
                        src="${food.img}"
                        alt="${food.name}"
                        onerror="this.onerror=null;this.src='${imageFallback(food.name)}'"
                    >

                </div>

                <div class="food-info">

                    <span class="food-tenant">
                        🏪 ${sellers[food.tenant].name}
                    </span>

                    <h3>${food.name}</h3>

                    <div class="food-rating">
                        ⭐ ${food.rating}
                    </div>

                    <div class="food-price">
                        ${rupiah(food.price)}
                    </div>

                    <div class="quantity-control">

                        <button
                            class="qty-minus"
                            onclick="changeSelectedQty(${food.id}, -1)">

                            −

                        </button>

                        <span class="qty-number">
                            ${qty}
                        </span>

                        <button
                            class="qty-plus"
                            onclick="changeSelectedQty(${food.id}, 1)">

                            +

                        </button>

                    </div>

                    <button
                        class="add-button"
                        onclick="addSelectedToCart(${food.id})">

                        🛒 Tambahkan ${qty} ke Keranjang

                    </button>

                </div>

            </div>
        `;

    }).join("");

}


/* =========================================
   PILIH JUMLAH MAKANAN LANGSUNG
========================================= */

function changeSelectedQty(id, amount) {

    const currentQty = selectedQty[id] || 1;

    const newQty = currentQty + amount;

    if (newQty < 1 || newQty > 99) return;

    selectedQty[id] = newQty;

    renderStoreMenu();

}


/* =========================================
   TAMBAHKAN MENU KE KERANJANG
========================================= */

function addSelectedToCart(id) {

    const food = foods.find(item => item.id === id);

    if (!food) return;

    const qty = selectedQty[id] || 1;

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.qty += qty;

    } else {

        cart.push({
            ...food,
            qty: qty
        });

    }

    selectedQty[id] = 1;

    renderCart();

    renderStoreMenu();

}


/* =========================================
   FILTER KATEGORI
========================================= */

document.querySelectorAll("#cats button").forEach(button => {

    button.addEventListener("click", function() {

        category = this.dataset.cat;

        document.querySelectorAll("#cats button")
            .forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        renderStoreMenu();

    });

});


/* =========================================
   PENCARIAN KEDAI / MENU
========================================= */

search.addEventListener("input", function() {

    if (selectedTenant) {

        renderStoreMenu();

    } else {

        renderStores();

    }

});


/* =========================================
   TAMPILKAN KERANJANG
========================================= */

function renderCart() {

    const items = document.getElementById("items");

    if (cart.length === 0) {

        items.innerHTML = `
            <div class="empty-cart">

                <div style="font-size:45px;margin-bottom:15px;">
                    🛒
                </div>

                <h3>Keranjang masih kosong</h3>

                <p style="margin-top:10px;">
                    Yuk, pilih makanan favoritmu!
                </p>

            </div>
        `;

    } else {

        items.innerHTML = cart.map(item => `

            <div class="cart-item">

                <h4>${item.name}</h4>

                <small>
                    🏪 ${sellers[item.tenant].name}
                </small>

                <div class="cart-item-price">
                    ${rupiah(item.price * item.qty)}
                </div>

                <div class="cart-quantity">

                    <button onclick="changeQty(${item.id}, -1)">
                        −
                    </button>

                    <span>${item.qty}</span>

                    <button onclick="changeQty(${item.id}, 1)">
                        +
                    </button>

                </div>

            </div>

        `).join("");

    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    const count = cart.reduce(
        (sum, item) => sum + item.qty,
        0
    );

    document.getElementById("total").textContent =
        rupiah(total);

    document.getElementById("count").textContent =
        count;

}


/* =========================================
   UBAH JUMLAH DI KERANJANG
========================================= */

function changeQty(id, amount) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.qty += amount;

    if (item.qty <= 0) {

        cart = cart.filter(item => item.id !== id);

    }

    renderCart();

}


/* =========================================
   BUKA / TUTUP KERANJANG
========================================= */

function cartOpen(show = true) {

    document.getElementById("drawer")
        .classList.toggle("open", show);

    document.getElementById("shade")
        .classList.toggle("show", show);

}


/* =========================================
   CHECKOUT WHATSAPP PER KEDAI
========================================= */

function checkout() {

    if (cart.length === 0) {

        alert("Keranjang kamu masih kosong!");

        return;

    }

    const paymentInput = document.querySelector(
        'input[name="payment"]:checked'
    );

    if (!paymentInput) {

        alert("Silakan pilih metode pembayaran!");

        return;

    }

    const payment = paymentInput.value;

    const groupedOrders = {};

    cart.forEach(item => {

        if (!groupedOrders[item.tenant]) {
            groupedOrders[item.tenant] = [];
        }

        groupedOrders[item.tenant].push(item);

    });

    const tenantIds = Object.keys(groupedOrders);

    if (tenantIds.length > 1) {

        alert(
            "Keranjang berisi beberapa kedai. " +
            "Pesanan akan dikirim ke masing-masing penjual."
        );

    }

    tenantIds.forEach(tenantId => {

        const seller = sellers[tenantId];

        const orders = groupedOrders[tenantId];

        let total = 0;

        let message =
            "Halo " + seller.name + "! 👋\n\n" +
            "Saya ingin memesan melalui website KANTINKU.\n\n" +
            "📋 *DETAIL PESANAN*\n";

        orders.forEach(item => {

            const subtotal = item.price * item.qty;

            total += subtotal;

            message +=
                "\n• " + item.name +
                "\n  Jumlah: " + item.qty +
                "\n  Harga: " + rupiah(subtotal) +
                "\n";

        });

        message +=
            "\n----------------------\n" +
            "Total: " + rupiah(total) +
            "\n💳 Pembayaran: " + payment +
            "\n\nMohon konfirmasi pesanan saya." +
            "\nTerima kasih!";

        const phone = seller.whatsapp;

        if (!phone || phone.length < 10) {

            alert(
                "Nomor WhatsApp " + seller.name +
                " belum diatur."
            );

            return;

        }

        const url =
            "https://wa.me/" + phone +
            "?text=" + encodeURIComponent(message);

        window.open(url, "_blank");

    });

    cartOpen(false);

}


/* =========================================
   MULAI WEBSITE
========================================= */

renderStores();

renderCart();