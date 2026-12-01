
"use strict";

// ==========================================
// 1. PRODUCT DATA
// ==========================================

const products = [
  {
    id: 1,
    name: "Ajazz N07Z Gaming Mouse",
    category: "Electronics",
    price: 199000,
    discount: 5,
    colors: ["Black", "White"],
    icon: "🖱️"
  },
  {
    id: 2,
    name: "Ajazz AK820 Gaming Keyboard",
    category: "Electronics",
    price: 600000,
    discount: 10,
    colors: ["Grey White", "Black"],
    icon: "⌨️"
  },
  {
    id: 3,
    name: "JBL Waterproof Bluetooth",
    category: "Electronics",
    price: 555000,
    discount: 5,
    colors: ["Merah", "Biru"],
    icon: "🔊"
  },
  {
    id: 4,
    name: "SanDisk Flashdisk 64 GB",
    category: "Accessories",
    price: 150000,
    discount: 0,
    colors: [],
    icon: "💾"
  },
  {
    id: 5,
    name: "Buku Otodidak Coding",
    category: "Books",
    price: 67000,
    discount: 0,
    colors: [],
    icon: "📘"
  }
];

// ==========================================
// 2. APP STATE
// ==========================================

let cart = [];
let activeCategory = "All";
let searchTerm = "";
let sortMode = "featured";

let selectedProductId = null;
let selectedColor = null;
let voucherApplied = false;
let toastTimeout = null;

// ==========================================
// 3. CONSTANTS
// ==========================================

const VOUCHER_CODE = "HEMAT10";
const VOUCHER_MINIMUM = 200000;
const VOUCHER_RATE = 0.10;
const VOUCHER_MAXIMUM = 50000;

const SHIPPING_COST = 15000;
const FREE_SHIPPING_MINIMUM = 500000;

const CASHBACK_MINIMUM = 300000;
const CASHBACK_RATE = 0.05;
const CASHBACK_MAXIMUM = 25000;

// ==========================================
// 4. DOM ELEMENTS
// ==========================================

const productGrid = document.getElementById("productGrid");
const emptyProducts = document.getElementById("emptyProducts");

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartBottom = document.getElementById("cartBottom");
const cartCount = document.getElementById("cartCount");

const variantModal = document.getElementById("variantModal");
const variantOptions = document.getElementById("variantOptions");
const variantProductName = document.getElementById("variantProductName");
const confirmVariant = document.getElementById("confirmVariant");

const checkoutModal = document.getElementById("checkoutModal");
const checkoutSummary = document.getElementById("checkoutSummary");

const voucherInput = document.getElementById("voucherInput");
const voucherMessage = document.getElementById("voucherMessage");

// ==========================================
// 5. HELPER FUNCTIONS
// ==========================================

function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(amount);
}

function getProduct(id) {
  return products.find(product => product.id === Number(id));
}

function getDiscountedPrice(product) {
  return Math.round(product.price * (1 - product.discount / 100));
}

function getCartSubtotal() {
  return cart.reduce((total, item) => {
    const product = getProduct(item.id);
    return total + (product.price * item.quantity);
  }, 0);
}

function getProductDiscount() {
  return cart.reduce((total, item) => {
    const product = getProduct(item.id);
    return total + (
      (product.price - getDiscountedPrice(product)) * item.quantity
    );
  }, 0);
}

function getDiscountedSubtotal() {
  return getCartSubtotal() - getProductDiscount();
}

function getVoucherDiscount() {
  if (!voucherApplied) return 0;

  const subtotal = getDiscountedSubtotal();

  if (subtotal < VOUCHER_MINIMUM) return 0;

  return Math.min(
    Math.round(subtotal * VOUCHER_RATE),
    VOUCHER_MAXIMUM
  );
}

function getShippingCost() {
  const afterVoucher = getDiscountedSubtotal() - getVoucherDiscount();

  return afterVoucher >= FREE_SHIPPING_MINIMUM ? 0 : SHIPPING_COST;
}

function getCashback() {
  const afterVoucher = getDiscountedSubtotal() - getVoucherDiscount();

  if (afterVoucher < CASHBACK_MINIMUM) return 0;

  return Math.min(
    Math.round(afterVoucher * CASHBACK_RATE),
    CASHBACK_MAXIMUM
  );
}

function getTotal() {
  return (
    getDiscountedSubtotal() -
    getVoucherDiscount() +
    getShippingCost()
  );
}

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// ==========================================
// 6. PRODUCT RENDERING
// ==========================================

function renderProducts() {
  let filteredProducts = [...products];

  if (activeCategory !== "All") {
    filteredProducts = filteredProducts.filter(
      product => product.category === activeCategory
    );
  }

  if (searchTerm) {
    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(searchTerm)
    );
  }

  if (sortMode === "low") {
    filteredProducts.sort(
      (a, b) => getDiscountedPrice(a) - getDiscountedPrice(b)
    );
  } else if (sortMode === "high") {
    filteredProducts.sort(
      (a, b) => getDiscountedPrice(b) - getDiscountedPrice(a)
    );
  } else if (sortMode === "name") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  productGrid.innerHTML = "";

  emptyProducts.hidden = filteredProducts.length !== 0;

  filteredProducts.forEach(product => {
    const discountedPrice = getDiscountedPrice(product);

    const card = document.createElement("article");
    card.className = "product-card";

    const visual = document.createElement("div");
    visual.className = "product-visual";

    const symbol = document.createElement("span");
    symbol.className = "product-symbol";
    symbol.textContent = product.icon;

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    visual.append(symbol, category);

    if (product.discount > 0) {
      const badge = document.createElement("span");
      badge.className = "discount-badge";
      badge.textContent = `-${product.discount}%`;
      visual.appendChild(badge);
    }

    const info = document.createElement("div");
    info.className = "product-info";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const price = document.createElement("div");
    price.className = "product-price";

    const currentPrice = document.createElement("strong");
    currentPrice.textContent = formatRupiah(discountedPrice);
    price.appendChild(currentPrice);

    if (product.discount > 0) {
      const oldPrice = document.createElement("span");
      oldPrice.className = "old-price";
      oldPrice.textContent = formatRupiah(product.price);
      price.appendChild(oldPrice);
    }

    const colors = document.createElement("p");
    colors.className = "product-colors";
    colors.textContent = product.colors.length
      ? `Available: ${product.colors.join(" / ")}`
      : "No color selection required";

    const addButton = document.createElement("button");
    addButton.className = "add-button";
    addButton.type = "button";
    addButton.dataset.add = String(product.id);
    addButton.textContent = "ADD TO BAG";

    info.append(title, price, colors, addButton);
    card.append(visual, info);
    productGrid.appendChild(card);
  });
}

// ==========================================
// 7. CATEGORY FILTERS
// ==========================================

document.getElementById("categoryFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");

  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll(".filter-button").forEach(filter => {
    filter.classList.toggle("active", filter === button);
  });

  renderProducts();
});

// ==========================================
// 8. SEARCH AND SORT
// ==========================================

document.getElementById("searchToggle").addEventListener("click", () => {
  const panel = document.getElementById("searchPanel");
  panel.hidden = !panel.hidden;

  if (!panel.hidden) {
    document.getElementById("searchInput").focus();
  }
});

document.getElementById("closeSearch").addEventListener("click", () => {
  document.getElementById("searchPanel").hidden = true;
});

document.getElementById("searchInput").addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});

document.getElementById("sortSelect").addEventListener("change", event => {
  sortMode = event.target.value;
  renderProducts();
});

// ==========================================
// 9. PRODUCT VARIANT MODAL
// ==========================================

function openVariantModal(product) {
  selectedProductId = product.id;
  selectedColor = null;

  variantProductName.textContent = product.name;
  variantOptions.innerHTML = "";
  confirmVariant.disabled = true;

  product.colors.forEach(color => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "color-option";
    button.dataset.color = color;

    const swatch = document.createElement("span");
    swatch.className = "color-swatch";

    const colorMap = {
      Black: "#202020",
      White: "#FFFFFF",
      "Grey White": "#D9DDE2",
      Merah: "#D94343",
      Biru: "#397BC5"
    };

    swatch.style.backgroundColor = colorMap[color] || "#D9DDE2";

    const label = document.createElement("span");
    label.textContent = color;

    button.append(swatch, label);
    variantOptions.appendChild(button);
  });

  variantModal.hidden = false;
  document.body.classList.add("no-scroll");
}

function closeVariantModal() {
  variantModal.hidden = true;
  selectedProductId = null;
  selectedColor = null;
  document.body.classList.remove("no-scroll");
}

variantOptions.addEventListener("click", event => {
  const button = event.target.closest("[data-color]");

  if (!button) return;

  selectedColor = button.dataset.color;

  variantOptions.querySelectorAll(".color-option").forEach(option => {
    option.classList.toggle("active", option === button);
  });

  confirmVariant.disabled = false;
});

document.getElementById("closeVariant").addEventListener("click", closeVariantModal);

confirmVariant.addEventListener("click", () => {
  if (!selectedProductId || !selectedColor) return;

  addToCart(selectedProductId, selectedColor);
  closeVariantModal();
});

// ==========================================
// 10. ADD TO CART
// ==========================================

function addToCart(productId, color = null) {
  const product = getProduct(productId);

  if (!product) return;

  const existingItem = cart.find(item =>
    item.id === product.id && item.color === color
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      color,
      quantity: 1
    });
  }

  renderCart();
  showToast(`${product.name} added to your bag.`);
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");

  if (!button) return;

  const product = getProduct(button.dataset.add);

  if (!product) return;

  if (product.colors.length > 0) {
    openVariantModal(product);
  } else {
    addToCart(product.id);
  }
});

// ==========================================
// 11. CART DRAWER
// ==========================================

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartOverlay.hidden = false;
  document.body.classList.add("no-scroll");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartOverlay.hidden = true;

  if (variantModal.hidden && checkoutModal.hidden) {
    document.body.classList.remove("no-scroll");
  }
}

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.getElementById("continueShopping").addEventListener("click", () => {
  closeCart();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

// ==========================================
// 12. CART RENDERING
// ==========================================

function renderCart() {
  cartItems.innerHTML = "";

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  cartCount.textContent = String(totalQuantity);

  const isEmpty = cart.length === 0;

  cartEmpty.hidden = !isEmpty;
  cartBottom.hidden = isEmpty;

  cartItems.hidden = isEmpty;

  if (isEmpty) {
    voucherApplied = false;
    voucherInput.value = "";
    setVoucherMessage("", "");
    updateCartTotals();
    return;
  }

  cart.forEach(item => {
    const product = getProduct(item.id);
    const itemPrice = getDiscountedPrice(product);

    const article = document.createElement("article");
    article.className = "cart-item";

    const visual = document.createElement("div");
    visual.className = "cart-item-visual";
    visual.textContent = product.icon;

    const details = document.createElement("div");

    const title = document.createElement("h4");
    title.textContent = product.name;

    const variant = document.createElement("p");
    variant.textContent = item.color ? `Color: ${item.color}` : "Standard";

    const actions = document.createElement("div");
    actions.className = "cart-item-actions";

    const decrease = document.createElement("button");
    decrease.className = "quantity-button";
    decrease.type = "button";
    decrease.dataset.action = "decrease";
    decrease.textContent = "−";

    const quantity = document.createElement("span");
    quantity.className = "quantity-value";
    quantity.textContent = String(item.quantity);

    const increase = document.createElement("button");
    increase.className = "quantity-button";
    increase.type = "button";
    increase.dataset.action = "increase";
    increase.textContent = "+";

    const remove = document.createElement("button");
    remove.className = "remove-button";
    remove.type = "button";
    remove.dataset.action = "remove";
    remove.textContent = "Remove";

    [decrease, increase, remove].forEach(button => {
      button.dataset.id = String(item.id);
      button.dataset.color = item.color || "";
    });

    actions.append(decrease, quantity, increase, remove);
    details.append(title, variant, actions);

    const price = document.createElement("strong");
    price.className = "cart-item-price";
    price.textContent = formatRupiah(itemPrice * item.quantity);

    article.append(visual, details, price);
    cartItems.appendChild(article);
  });

  // If cart changes and voucher no longer qualifies, remove the voucher.
  if (voucherApplied && getDiscountedSubtotal() < VOUCHER_MINIMUM) {
    voucherApplied = false;
    setVoucherMessage(
      "Voucher removed: minimum purchase is no longer met.",
      "error"
    );
  }

  updateCartTotals();
}

cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");

  if (!button) return;

  const id = Number(button.dataset.id);
  const color = button.dataset.color || null;

  const item = cart.find(entry =>
    entry.id === id && entry.color === color
  );

  if (!item) return;

  if (button.dataset.action === "increase") {
    item.quantity += 1;
  } else if (button.dataset.action === "decrease") {
    item.quantity -= 1;

    if (item.quantity <= 0) {
      cart = cart.filter(entry => entry !== item);
    }
  } else if (button.dataset.action === "remove") {
    cart = cart.filter(entry => entry !== item);
  }

  renderCart();
});

// ==========================================
// 13. VOUCHER SYSTEM
// ==========================================

function setVoucherMessage(message, type) {
  voucherMessage.textContent = message;
  voucherMessage.className = "voucher-message";

  if (type) {
    voucherMessage.classList.add(type);
  }
}

function applyVoucher() {
  const enteredCode = voucherInput.value.trim().toUpperCase();

  if (cart.length === 0) {
    setVoucherMessage("Add a product before applying a voucher.", "error");
    return;
  }

  if (enteredCode !== VOUCHER_CODE) {
    voucherApplied = false;
    setVoucherMessage("Invalid voucher code.", "error");
    updateCartTotals();
    return;
  }

  if (getDiscountedSubtotal() < VOUCHER_MINIMUM) {
    voucherApplied = false;
    setVoucherMessage(
      `Minimum purchase is ${formatRupiah(VOUCHER_MINIMUM)} after product discounts.`,
      "error"
    );
    updateCartTotals();
    return;
  }

  voucherApplied = true;

  setVoucherMessage(
    "Voucher HEMAT10 successfully applied!",
    "success"
  );

  updateCartTotals();
  showToast("Voucher HEMAT10 applied!");
}

document.getElementById("applyVoucherBtn").addEventListener("click", applyVoucher);

voucherInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    applyVoucher();
  }
});

// ==========================================
// 14. COPY VOUCHER
// ==========================================

document.getElementById("copyVoucherBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(VOUCHER_CODE);
    showToast("Voucher HEMAT10 copied!");
  } catch (error) {
    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = VOUCHER_CODE;
    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";

    document.body.appendChild(temporaryInput);
    temporaryInput.select();

    const copied = document.execCommand("copy");
    temporaryInput.remove();

    if (copied) {
      showToast("Voucher HEMAT10 copied!");
    } else {
      showToast("Please copy the code: HEMAT10");
    }
  }
});

// ==========================================
// 15. PRICE CALCULATION
// ==========================================

function updateCartTotals() {
  const subtotal = getCartSubtotal();
  const productDiscount = getProductDiscount();
  const voucherDiscount = getVoucherDiscount();
  const shipping = getShippingCost();
  const total = getTotal();
  const cashback = getCashback();

  document.getElementById("subtotalValue").textContent =
    formatRupiah(subtotal);

  document.getElementById("productDiscountValue").textContent =
    `-${formatRupiah(productDiscount)}`;

  document.getElementById("voucherSummaryRow").hidden =
    !voucherApplied;

  document.getElementById("voucherDiscountValue").textContent =
    `-${formatRupiah(voucherDiscount)}`;

  document.getElementById("shippingValue").textContent =
    shipping === 0 ? "FREE" : formatRupiah(shipping);

  document.getElementById("totalValue").textContent =
    formatRupiah(total);

  document.getElementById("shippingNote").textContent =
    shipping === 0
      ? "You unlocked free shipping!"
      : `Spend ${formatRupiah(FREE_SHIPPING_MINIMUM - (getDiscountedSubtotal() - voucherDiscount))} more after voucher for free shipping.`;

  document.getElementById("cashbackNote").textContent =
    cashback > 0
      ? `You'll earn ${formatRupiah(cashback)} cashback (demo).`
      : `Spend ${formatRupiah(Math.max(0, CASHBACK_MINIMUM - (getDiscountedSubtotal() - voucherDiscount)))} more after voucher to qualify for cashback.`;
}

// ==========================================
// 16. CHECKOUT MODAL
// ==========================================

function openCheckout() {
  if (cart.length === 0) {
    showToast("Your shopping bag is empty.");
    return;
  }

  checkoutSummary.innerHTML = "";

  function addSummaryRow(label, value, isTotal = false) {
    const row = document.createElement("div");
    row.className = "checkout-summary-row";

    if (isTotal) {
      row.classList.add("checkout-summary-total");
    }

    const left = document.createElement("span");
    left.textContent = label;

    const right = document.createElement("strong");
    right.textContent = value;

    row.append(left, right);
    checkoutSummary.appendChild(row);
  }

  cart.forEach(item => {
    const product = getProduct(item.id);
    const name = item.color
      ? `${product.name} (${item.color})`
      : product.name;

    addSummaryRow(
      `${name} × ${item.quantity}`,
      formatRupiah(getDiscountedPrice(product) * item.quantity)
    );
  });

  addSummaryRow("Subtotal", formatRupiah(getCartSubtotal()));
  addSummaryRow("Product discounts", `-${formatRupiah(getProductDiscount())}`);

  if (voucherApplied) {
    addSummaryRow("HEMAT10 voucher", `-${formatRupiah(getVoucherDiscount())}`);
  }

  addSummaryRow(
    "Shipping",
    getShippingCost() === 0 ? "FREE" : formatRupiah(getShippingCost())
  );

  addSummaryRow("Total", formatRupiah(getTotal()), true);

  if (getCashback() > 0) {
    addSummaryRow("Potential cashback", formatRupiah(getCashback()));
  }

  checkoutModal.hidden = false;
  document.body.classList.add("no-scroll");
}

function closeCheckout() {
  checkoutModal.hidden = true;

  if (cartDrawer.classList.contains("open")) {
    document.body.classList.add("no-scroll");
  } else if (variantModal.hidden) {
    document.body.classList.remove("no-scroll");
  }
}

document.getElementById("checkoutBtn").addEventListener("click", openCheckout);
document.getElementById("closeCheckout").addEventListener("click", closeCheckout);

document.getElementById("finishCheckout").addEventListener("click", () => {
  cart = [];
  voucherApplied = false;

  voucherInput.value = "";
  setVoucherMessage("", "");

  renderCart();
  closeCheckout();
  closeCart();

  showToast("Demo order completed. Thank you for shopping with ABNOVA!");
});

// ==========================================
// 17. KEYBOARD AND BACKDROP CONTROLS
// ==========================================

variantModal.addEventListener("click", event => {
  if (event.target === variantModal) {
    closeVariantModal();
  }
});

checkoutModal.addEventListener("click", event => {
  if (event.target === checkoutModal) {
    closeCheckout();
  }
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;

  if (!checkoutModal.hidden) {
    closeCheckout();
  } else if (!variantModal.hidden) {
    closeVariantModal();
  } else if (cartDrawer.classList.contains("open")) {
    closeCart();
  }
});

// ==========================================
// 18. INITIALIZE
// ==========================================

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

renderProducts();
renderCart();
