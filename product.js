document.addEventListener('DOMContentLoaded', async () => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    document.getElementById('cart-count').textContent = cart.length;

    const productId = localStorage.getItem('selectedProductId');
    const container = document.getElementById('product-details');

    if (!productId) {
        container.innerHTML = '<p class="loading-text">პროდუქტი არ არის არჩეული.</p>';
        return;
    }

    try {
        const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
        const product = await response.json();

        container.innerHTML = `
            <div class="product-single">
                <img src="${product.image}" alt="${product.title}" class="single-img">
                <div class="single-info">
                    <span class="category">${product.category}</span>
                    <h1>${product.title}</h1>
                    <p class="description">${product.description}</p>
                    <p class="price">${product.price} $</p>
                    <button class="btn-detail-add" id="add-now-btn">კალათაში დამატება</button>
                </div>
            </div>
        `;

        // დეტალური გვერდიდან კალათაში დამატების ივენთი
        document.getElementById('add-now-btn').addEventListener('click', (e) => {
            cart.push({ id: product.id, title: product.title, price: product.price });
            localStorage.setItem('cart', JSON.stringify(cart));
            document.getElementById('cart-count').textContent = cart.length;

            e.target.textContent = 'წარმატებით დაემატა!';
            e.target.style.backgroundColor = '#2ed573';

            setTimeout(() => {
                e.target.textContent = 'კალათაში დამატება';
                e.target.style.backgroundColor = '#10ac84';
            }, 1500);
        });

    } catch (error) {
        container.innerHTML = '<p class="loading-text" style="color:red;">შეცდომა მონაცემების წამოღებისას.</p>';
        console.error(error);
    }
});