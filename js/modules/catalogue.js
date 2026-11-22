import { request } from "../services/productApi.js";

export async function getProducts() {
    return await request("/product");
}