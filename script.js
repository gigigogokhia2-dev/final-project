// LocalStorage-დან კალათის მასივის წამოღება
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// კალათის რაოდენობის განახლების ფუნქცია ჰედერში
const updateCartCount = () => {
    const cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) {
        cartCountEl.textContent = cart.length;
    }
};

// პროდუქტების წამოღება API-დან (Async/Await და Arrow Function)
const loadProducts = async () => {
    const grid = document.getElementById('products-grid');

    try {
        const response = await fetch('https://fakestoreapi.com/products?limit=9');

        if (!response.ok) {
            throw new Error('სერვერის შეცდომა');
        }

        const products = await response.json();
        grid.innerHTML = ''; // ვასუფთავებთ "იტვირთება..." ტექსტს

        // პროდუქტების დინამიკური ჩახატვა DOM-ში
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';

            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}">
                <h3>${product.title.slice(0, 35)}...</h3>
                <p class="price">${product.price} $</p>
                <div class="card-buttons">
                    <button class="btn btn-view" data-id="${product.id}">ნახვა</button>
                    <button class="btn btn-add" data-id="${product.id}" data-title="${product.title}" data-price="${product.price}">კალათაში</button>
                </div>
            `;

            grid.appendChild(card);
        });

        // ივენთების მიბმა ახლად შექმნილ ღილაკებზე
        attachCardEvents();

    } catch (error) {
        grid.innerHTML = '<p class="loading-text" style="color:red;">მონაცემების ჩატვირთვა ვერ მოხერხდა.</p>';
        console.error(error);
    }
};

// ღილაკების ივენთების მართვა
const attachCardEvents = () => {
    // დეტალებზე გადასვლის ივენთი
    const viewButtons = document.querySelectorAll('.btn-view');
    viewButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            localStorage.setItem('selectedProductId', id);
            window.location.href = 'product.html';
        });
    });

    // კალათაში დამატების ივენთი (DOM მანიპულაციით, alert-ის გარეშე)
    const addButtons = document.querySelectorAll('.btn-add');
    addButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            const title = e.target.getAttribute('data-title');
            const price = e.target.getAttribute('data-price');

            cart.push({ id, title, price });
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();

            // ვიზუალური ეფექტი ღილაკზე (DOM მანიპულაცია)
            const originalText = e.target.textContent;
            e.target.textContent = 'დაემატა!';
            e.target.style.backgroundColor = '#2ecc71';
            e.target.disabled = true;

            setTimeout(() => {
                e.target.textContent = originalText;
                e.target.style.backgroundColor = '#10ac84';
                e.target.disabled = false;
            }, 1200);
        });
    });
};

// გვერდის პირველადი ჩატვირთვის ივენთი
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    updateCartCount();
});
