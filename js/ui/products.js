function renderProducts(products) {
    const container = document.querySelector("#products-container");

    container.replaceChildren();

    products.forEach(product => {
        const card = document.createElement("article");
        card.classList.add("product-card");

        const title = document.createElement("h3");
        title.textContent = product.title;

        const description = document.createElement("p");
        description.textContent = product.description;

        const price = document.createElement("p");
        price.textContent = `${product.price} MAD`;
        price.classList.add("product-price")

        const status = document.createElement("p");
        status.textContent = product.status;
        status.classList.add("product-status");
        
        if (product.status === "available") {
            status.classList.add("product-status--available");
        } else if (product.status === "unavailable") {
            status.classList.add("product-status--unavailable");
        }

        const date = document.createElement("p");
        date.textContent = product.date;
        date.classList.add("product-date");

        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(price);
        card.appendChild(status);
        card.appendChild(date);
        container.appendChild(card);
    });
}

export { renderProducts };