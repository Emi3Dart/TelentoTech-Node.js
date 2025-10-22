import { fetchAPI } from '../utils/fetchAPI.js';

export class ProductRepository {
    async findAll() {
        return await fetchAPI('/products');
    }

    async findById(productId) {
        return await fetchAPI(`/products/${productId}`);
    }

    async create(productData) {
        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(productData),
        };
        return await fetchAPI('/products', options);
    }

    async delete(productId) {
        const options = {
            method: 'DELETE',
        };
        return await fetchAPI(`/products/${productId}`, options);
    }
}