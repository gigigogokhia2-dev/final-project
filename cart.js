let cart = JSON.parse(localStorage.getItem('cart')) || [];

// კალათის ელემენტების ეკრანზე გამოტანის ფუნქცია
const renderCart = () => {
    const cartItemsDiv = document.getElementById('cart-items');
    const totalDiv = document.getElementById('cart-total');

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align:center; color:#7f8c8d;">კალათა ცარიელია.</p>';
        totalDiv.innerHTML = '<h3>სულ: 0.00 $</h3>';
        return;
    }

    cartItemsDiv.innerHTML = '';
    let totalPrice = 0;

    cart.forEach((item, index) => {
        totalPrice += parseFloat(item.price);

        const itemRow = document.createElement('div');
        itemRow.className = 'cart-item';

        itemRow.innerHTML = `
            <span class="item-title">${item.title}</span>
            <div class="item-right">
                <span class="item-price">${item.price} $</span>
                <button class="btn-delete" data-index="${index}">წაშლა</button>
            </div>
        `;

        cartItemsDiv.appendChild(itemRow);
    });

    totalDiv.innerHTML = `<h3>სულ: ${totalPrice.toFixed(2)} $</h3>`;
    attachDeleteEvents();
};

// წაშლის ღილაკების ივენთები
const attachDeleteEvents = () => {
    const deleteButtons = document.querySelectorAll('.btn-delete');
    deleteButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const index = e.target.getAttribute('data-index');
            cart.splice(index, 1); // მასივიდან ელემენტის ამოგდება
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart(); // გვერდის გადახატვა
        });
    });
};

// ფორმის ვალიდაციის ივენთ ჰენდლერი
const form = document.getElementById('checkout-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // ბრაუზერის გადატვირთვის გაუქმება

        const username = document.getElementById('username').value.trim();
        const email = document.getElementById('email').value.trim();
        const address = document.getElementById('address').value.trim();

        const nameError = document.getElementById('name-error');
        const emailError = document.getElementById('email-error');
        const addressError = document.getElementById('address-error');

        // შეცდომების ტექსტების გასუფთავება
        nameError.textContent = '';
        emailError.textContent = '';
        addressError.textContent = '';

        let isValid = true;

        if (username.length < 4) {
            nameError.textContent = 'სახელი და გვარი უნდა იყოს მინიმუმ 4 სიმბოლო!';
            isValid = false;
        }

        if (!email.includes('@') || !email.includes('.')) {
            emailError.textContent = 'შეიყვანეთ ელ-ფოსტის სწორი ფორმატი!';
            isValid = false;
        }

        if (address.length < 6) {
            addressError.textContent = 'მიუთითეთ სრული მისამართი!';
            isValid = false;
        }

        if (cart.length === 0) {
            nameError.textContent = 'კალათა ცარიელია! შეკვეთას ვერ გააფორმებთ.';
            return;
        }

        // წარმატებული ვალიდაციის შემთხვევა (DOM მანიპულაცია, alert-ის გარეშე)
        if (isValid) {
            const checkoutSection = document.querySelector('.checkout-section');
            checkoutSection.innerHTML = `
                <div style="text-align:center; padding: 20px; color: #2ecc71;">
                    <h2>🎉 შეკვეთა მიღებულია!</h2>
                    <p>მადლობა, ${username}.</p>
                    <p>მიწოდების მისამართი: <strong>${address}</strong></p>
                </div>
            `;

            cart = [];
            localStorage.removeItem('cart');
            renderCart();
        }
    });
}

document.addEventListener('DOMContentLoaded', renderCart);