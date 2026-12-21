document.addEventListener("DOMContentLoaded", function () {
  let cart = [];

  const cartCountEl = document.getElementById("cart-count");
  const cartItemsEl = document.getElementById("cart-items");
  const cartEmptyMessageEl = document.getElementById("cart-empty-message");
  const cartTotalEl = document.getElementById("cart-total");
  const clearCartBtn = document.getElementById("clear-cart-btn");
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");

  const checkoutForm = document.getElementById("checkout-form");
  const nameInput = document.getElementById("customer-name");
  const emailInput = document.getElementById("customer-email");
  const phoneInput = document.getElementById("customer-phone");
  const nameErrorEl = document.getElementById("customer-name-error");
  const emailErrorEl = document.getElementById("customer-email-error");
  const phoneErrorEl = document.getElementById("customer-phone-error");
  const checkoutMessageEl = document.getElementById("checkout-message");

  function formatCurrency(amount) {
    const rounded = Math.max(0, Math.round(Number(amount) || 0));
    return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " đ";
  }

  function getTotalQuantity() {
    return cart.reduce(function (sum, item) {
      return sum + item.quantity;
    }, 0);
  }

  function getTotalPrice() {
    return cart.reduce(function (sum, item) {
      return sum + item.price * item.quantity;
    }, 0);
  }

  function renderCart() {
    cartItemsEl.innerHTML = "";

    if (cart.length === 0) {
      cartEmptyMessageEl.classList.remove("d-none");
    } else {
      cartEmptyMessageEl.classList.add("d-none");

      cart.forEach(function (item) {
        const row = document.createElement("tr");

        const productCell = document.createElement("td");
        const productWrap = document.createElement("div");
        productWrap.className = "d-flex align-items-center gap-2";

        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;
        img.className = "cart-item-img";

        const nameSpan = document.createElement("span");
        nameSpan.className = "fw-semibold";
        nameSpan.textContent = item.name;

        productWrap.appendChild(img);
        productWrap.appendChild(nameSpan);
        productCell.appendChild(productWrap);

        const priceCell = document.createElement("td");
        priceCell.className = "text-nowrap";
        priceCell.textContent = formatCurrency(item.price);

        const qtyCell = document.createElement("td");
        const qtyGroup = document.createElement("div");
        qtyGroup.className = "qty-group";

        const decreaseBtn = document.createElement("button");
        decreaseBtn.type = "button";
        decreaseBtn.className = "qty-btn";
        decreaseBtn.dataset.action = "decrease";
        decreaseBtn.dataset.id = item.id;
        decreaseBtn.setAttribute("aria-label", "Giảm số lượng");
        decreaseBtn.textContent = "−";

        const qtyValue = document.createElement("span");
        qtyValue.className = "qty-value";
        qtyValue.textContent = String(item.quantity);

        const increaseBtn = document.createElement("button");
        increaseBtn.type = "button";
        increaseBtn.className = "qty-btn";
        increaseBtn.dataset.action = "increase";
        increaseBtn.dataset.id = item.id;
        increaseBtn.setAttribute("aria-label", "Tăng số lượng");
        increaseBtn.textContent = "+";

        qtyGroup.appendChild(decreaseBtn);
        qtyGroup.appendChild(qtyValue);
        qtyGroup.appendChild(increaseBtn);
        qtyCell.appendChild(qtyGroup);

        const subtotalCell = document.createElement("td");
        subtotalCell.className = "fw-semibold text-primary text-nowrap";
        subtotalCell.textContent = formatCurrency(item.price * item.quantity);

        const actionCell = document.createElement("td");
        actionCell.className = "text-end";
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "remove-item-btn";
        removeBtn.dataset.action = "remove";
        removeBtn.dataset.id = item.id;
        removeBtn.textContent = "Xóa";
        actionCell.appendChild(removeBtn);

        row.appendChild(productCell);
        row.appendChild(priceCell);
        row.appendChild(qtyCell);
        row.appendChild(subtotalCell);
        row.appendChild(actionCell);

        cartItemsEl.appendChild(row);
      });
    }

    cartCountEl.textContent = String(getTotalQuantity());
    cartTotalEl.textContent = formatCurrency(getTotalPrice());
  }

  function addToCart(product) {
    const existingItem = cart.find(function (item) {
      return item.id === product.id;
    });

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }

    renderCart();
  }

  function clearFieldError(inputEl, errorEl) {
    inputEl.classList.remove("is-invalid");
    errorEl.textContent = "";
  }

  function setFieldError(inputEl, errorEl, message) {
    inputEl.classList.add("is-invalid");
    errorEl.textContent = message;
  }

  function showCheckoutMessage(type, text) {
    checkoutMessageEl.innerHTML = "";
    const alertDiv = document.createElement("div");
    alertDiv.className = "alert alert-" + type + " mb-0";
    alertDiv.textContent = text;
    checkoutMessageEl.appendChild(alertDiv);
  }

  addToCartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const product = {
        id: button.dataset.id,
        name: button.dataset.name,
        price: Number(button.dataset.price),
        image: button.dataset.image
      };
      addToCart(product);
    });
  });

  cartItemsEl.addEventListener("click", function (event) {
    const target = event.target.closest("button[data-action]");
    if (!target) {
      return;
    }

    const action = target.dataset.action;
    const productId = target.dataset.id;
    const item = cart.find(function (entry) {
      return entry.id === productId;
    });

    if (!item) {
      return;
    }

    if (action === "increase") {
      item.quantity = Math.max(1, Math.floor(item.quantity) + 1);
      renderCart();
    } else if (action === "decrease") {
      if (item.quantity > 1) {
        item.quantity = Math.max(1, Math.floor(item.quantity) - 1);
        renderCart();
      }
    } else if (action === "remove") {
      cart = cart.filter(function (entry) {
        return entry.id !== productId;
      });
      renderCart();
    }
  });

  clearCartBtn.addEventListener("click", function () {
    cart = [];
    renderCart();
  });

  nameInput.addEventListener("input", function () {
    clearFieldError(nameInput, nameErrorEl);
  });

  emailInput.addEventListener("input", function () {
    clearFieldError(emailInput, emailErrorEl);
  });

  phoneInput.addEventListener("input", function () {
    clearFieldError(phoneInput, phoneErrorEl);
  });

  checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    clearFieldError(nameInput, nameErrorEl);
    clearFieldError(emailInput, emailErrorEl);
    clearFieldError(phoneInput, phoneErrorEl);
    checkoutMessageEl.innerHTML = "";

    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneRegex = /^\d{10}$/;

    let isValid = true;

    if (fullName === "") {
      setFieldError(nameInput, nameErrorEl, "Vui lòng nhập họ và tên.");
      isValid = false;
    }

    if (!emailRegex.test(email)) {
      setFieldError(emailInput, emailErrorEl, "Vui lòng nhập email hợp lệ.");
      isValid = false;
    }

    if (!phoneRegex.test(phone)) {
      setFieldError(phoneInput, phoneErrorEl, "Số điện thoại phải gồm đúng 10 chữ số.");
      isValid = false;
    }

    if (!isValid) {
      showCheckoutMessage("danger", "Vui lòng kiểm tra lại thông tin đặt hàng.");
      return;
    }

    if (cart.length === 0) {
      showCheckoutMessage("danger", "Giỏ hàng đang trống. Vui lòng thêm sản phẩm trước khi đặt hàng.");
      return;
    }

    const totalQty = getTotalQuantity();
    const totalPrice = formatCurrency(getTotalPrice());

    showCheckoutMessage(
      "success",
      "Đặt hàng thành công! Cảm ơn " +
        fullName +
        " đã đặt " +
        totalQty +
        " sản phẩm với tổng tiền " +
        totalPrice +
        "."
    );

    checkoutForm.reset();
    cart = [];
    renderCart();
  });

  renderCart();
});
