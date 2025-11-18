function addText(tag, content, parentSelector, className = "") {
    const element = document.createElement(tag);
    element.textContent = content;
    if (className) element.classList.add(className);
    document.querySelector(parentSelector).appendChild(element);
}

async function fetchProduct() {
    const loader = document.querySelector(".loader");
    loader.style.display = "block";

    const response = await fetch("https://corsproxy.io/?url=https://dummyjson.com/products/1");
    const product = await response.json();

    loader.style.display = "none";

    addText("h2", product.title, ".product-info");
    addText("p", product.description, ".product-info", "description");
    addText("p", product.price + " €", ".product-info", "price");
}

fetchProduct();

let cartCount = 0;

document.querySelector(".add-to-cart").addEventListener("click", () => {
    cartCount++;
    document.getElementById("cart-count").textContent = cartCount;
});