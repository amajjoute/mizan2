import { request } from "../services/productApi.js";

async function getProducts() {
    return await request("/product");
}

async function getProductById(id) {
    return await request(`/product/${id}`);
}

async function searchProducts(products, searchTerm) {
    return products.filter(
        product => product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
}

export { getProducts, getProductById, searchProducts };
