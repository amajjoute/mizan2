import {
    getProducts,
    getFilteredProducts
} from "../modules/catalogue.js";

import { renderProducts } from "./products.js";

let allProducts = [];
let controlsInitialized = false;

function updateCatalogue() {
    const searchTerm = document.querySelector("#search-product").value;
    const status = document.querySelector("#filter-status").value;
    const sortBy = document.querySelector("#sort-products").value;

    const filteredProducts = getFilteredProducts(
        allProducts,
        searchTerm,
        status,
        sortBy
    );

    renderProducts(filteredProducts);

    const catalogueStatus = document.querySelector("#catalogue-status");

    catalogueStatus.textContent = filteredProducts.length === 0
        ? "Aucun résultat trouvé."
        : `${filteredProducts.length} article(s) affiché(s).`;
}

function initCatalogueControls() {
    if (controlsInitialized) return;

    const searchInput = document.querySelector("#search-product");
    const statusFilter = document.querySelector("#filter-status");
    const sortSelect = document.querySelector("#sort-products");

    searchInput.addEventListener("input", updateCatalogue);
    statusFilter.addEventListener("change", updateCatalogue);
    sortSelect.addEventListener("change", updateCatalogue);

    controlsInitialized = true;
}

async function renderCatalogue() {
    const catalogueStatus = document.querySelector("#catalogue-status");

    catalogueStatus.textContent = "Chargement des articles...";

    try {
        allProducts = await getProducts();

        initCatalogueControls();
        updateCatalogue();

    } catch (error) {
        catalogueStatus.textContent = "Impossible de charger les articles.";
        console.error(error);
    }
}

export { renderCatalogue };