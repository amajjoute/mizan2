import { request } from "../services/productApi.js";

async function getProducts() {
    return await request("/product");
}

async function getProductById(id) {
    return await request(`/product/${id}`);
}

function searchProducts(products, searchTerm) {
    return products.filter(
        product => product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
}

function filterProducts(products, status) {
    if (status === "all") {
        return products;
    }

    return products.filter(product => product.status === status);
}

export { getProducts, getProductById, searchProducts, filterProducts };
