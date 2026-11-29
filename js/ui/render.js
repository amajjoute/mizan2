import { getProducts } from "../modules/catalogue.js";
import { renderProducts } from "./products.js";

async function renderCatalogue() {
    const status = document.querySelector("#catalogue-status");

    status.textContent = "Chargement des articles...";

    try {
        const products = await getProducts();

        renderProducts(products);

        status.textContent = products.length === 0
            ? "Aucun article disponible."
            : "";

    } catch (error) {
        status.textContent = "Impossible de charger les articles.";
        console.error(error);
    }
}

export { renderCatalogue };