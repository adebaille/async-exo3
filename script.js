function createElement(element, content, tag){
    const descriptionElement = document.createElement(element);
    descriptionElement.textContent = content;
    document.querySelector(tag).appendChild(descriptionElement);
}

document.querySelector("span").style.display = "none";

async function fetchProducts() {
    document.querySelector("span").style.display = "inherit";

    const response = await fetch("https://corsproxy.io/?url=https://dummyjson.com/products/1");
    const product = await response.json();

    document.querySelector("span").style.display = "none";

    createElement("h2", product.title, "body");
    createElement("p1", product.description, "body");
    createElement("p", product.category, "body");
}

fetchProducts();
