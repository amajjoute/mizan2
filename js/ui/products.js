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

        const status = document.createElement("p");
        status.textContent = product.status;

        const date = document.createElement("p");
        date.textContent = product.date;

        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(price);
        card.appendChild(status);
        card.appendChild(date);
        container.appendChild(card);
    });
}

export { renderProducts };