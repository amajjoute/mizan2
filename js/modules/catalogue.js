import { request } from "../services/productApi.js";

async function getProducts() {
    return await request("/product");
}

async function getProductById(id) {
    return await request(`/product/${id}`);
}

export { getProducts, getProductById };
