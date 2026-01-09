let cart = [];
let total = 0;

const buttons = document.querySelectorAll(".add-to-cart");
const cartItems = document.getElementById("cart-items");
const totalElement = document.getElementById("total");
const clearBtn = document.getElementById("clear-cart");

buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        const item = e.target.closest(".menu-item");

        const name = item.getAttribute("data-name");
        const price = parseFloat(item.getAttribute("data-price"));

        // تحقق إذا كان الصنف موجود مسبقًا
        const existingItem = cart.find(product => product.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ name, price, quantity: 1 });
        }

        updateCart();
    });
});

function updateCart() {
    cartItems.innerHTML = "";
    total = 0;

    cart.forEach((product, index) => {
        total += product.price * product.quantity;

        const li = document.createElement("li");
        li.innerHTML = `
            ${product.name} - ${product.price}$ × ${product.quantity}
            <button onclick="removeItem(${index})">❌</button>
        `;
        cartItems.appendChild(li);
    });

    totalElement.textContent = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

clearBtn.addEventListener("click", () => {
    cart = [];
    updateCart();
});
const checkoutForm = document.getElementById("checkout-form");
const orderMessage = document.getElementById("order-message");

checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (cart.length === 0) {
        orderMessage.textContent = "❌ السلة فارغة، أضف بعض الطلبات أولاً.";
        orderMessage.style.color = "red";
        return;
    }

    const name = document.getElementById("customer-name").value;
    const phone = document.getElementById("customer-phone").value;
    const address = document.getElementById("customer-address").value;

    // محاكاة إرسال الطلب
    orderMessage.textContent = `✅ شكرًا ${name}، تم استلام طلبك بنجاح! سنتواصل معك على الرقم ${phone}.`;
    orderMessage.style.color = "green";

    // تفريغ السلة بعد الطلب
    cart = [];
    updateCart();
    checkoutForm.reset();
});
const toggleBtn = document.getElementById("toggle-cart");
const cartBox = document.querySelector(".cart");

toggleBtn.addEventListener("click", () => {
    cartBox.classList.toggle("open");
});
