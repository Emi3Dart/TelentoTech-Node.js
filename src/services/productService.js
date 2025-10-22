import { ProductRepository } from '../repositories/productRepository.js';

export class ProductService {
    constructor() {
        this.productRepository = new ProductRepository();
    }

    async getAllProducts() {
        return await this.productRepository.findAll();
    }

    async getProductById(productId) {
        if (isNaN(productId) || productId <= 0) {
            throw new Error('ID de producto inválido. Debe ser un número positivo.');
        }
        return await this.productRepository.findById(productId);
    }

    async createProduct(title, price, category) {
        const priceNumber = parseFloat(price);
        if (isNaN(priceNumber) || priceNumber <= 0) {
            throw new Error('Precio inválido. Debe ser un número positivo.');
        }

        const productData = {
            title,
            price: priceNumber,
            category,
            description: `Producto ${title} creado desde CLI`,
            image: 'https://via.placeholder.com/200',
        };

        return await this.productRepository.create(productData);
    }

    async deleteProduct(productId) {
        if (isNaN(productId) || productId <= 0) {
            throw new Error('ID de producto inválido. Debe ser un número positivo.');
        }
        return await this.productRepository.delete(productId);
    }
}