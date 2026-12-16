
import axios from "axios";

const API_URL = "http://localhost:5001/";

export const checkStatus = () => {
    return axios.get(API_URL);
};

export const addProductToDB = (newProduct) => {
    return axios.post(API_URL + "products", newProduct);
};

export const fetchAllProducts = () => {
    return axios.get(API_URL + "products");
};

export const fetchProductById = (id) => {
    return axios.get(API_URL + "products/" + id);
};

export const updateProductInDB = (id, updatedProduct) => {
    return axios.put(API_URL + "products/" + id, updatedProduct);
};

export const deleteProductFromDB = (id) => {
    return axios.delete(API_URL + "products/" + id);
};
