import { request } from "../services/productApi.js";

async function getProducts() {
    return await request("/product");
}

async function getProductById(id) {
    return await request(`/product/${id}`);
}

function searchProducts(products, searchTerm = "") {
    searchTerm = searchTerm.trim().toLowerCase();
    return products.filter(
        product => product.title.toLowerCase().includes(searchTerm)
    );
}

function filterProducts(products, status) {
    if (status === "all") {
        return products;
    }

    return products.filter(product => product.status === status);
}

function sortProducts(products, sortBy) {
    const sortedProducts = [...products];

    if (sortBy === "title") {
        sortedProducts.sort(
            (a, b) => a.title.localeCompare(b.title)
        );
    }

    if (sortBy === "price") {
        sortedProducts.sort(
            (a, b) => a.price - b.price
        );
    }

    if (sortBy === "date") {
        sortedProducts.sort(
            (a, b) => new Date(b.date) - new Date(a.date)
        );
    }

    return sortedProducts;
}

function getFilteredProducts(products, searchTerm, status, sortBy) {
    let result = searchProducts(products, searchTerm);

    result = filterProducts(result, status);

    result = sortProducts(result, sortBy);

    return result;
}

export { getProducts, getProductById, searchProducts, filterProducts, sortProducts, getFilteredProducts };
