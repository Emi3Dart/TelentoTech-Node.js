import { ProductService } from '../services/productService.js';

export class ProductController {
    constructor() {
        this.productService = new ProductService();
    }

    async getAllProducts() {
        try {
            console.log('Obteniendo todos los productos...\n');
            const products = await this.productService.getAllProducts();
            console.log("Productos obtenidos:");
            console.log(JSON.stringify(products, null, 2));
        } catch (error) {
            console.error('Error al obtener productos:', error.message);
        }
    }

    async getProductById(productId) {
        try {
            console.log(`Obteniendo el producto con ID: ${productId}...\n`);
            const product = await this.productService.getProductById(Number(productId));
            console.log('Producto obtenido:');
            console.log(JSON.stringify(product, null, 2));
        } catch (error) {
            console.error('Error al obtener producto:', error.message);
        }
    }

    async createProduct(title, price, category) {
        try {
            console.log('Creando un nuevo producto...\n');
            const result = await this.productService.createProduct(title, price, category);
            console.log('Producto creado:');
            console.log(JSON.stringify(result, null, 2));
        } catch (error) {
            console.error('Error al crear producto:', error.message);
        }
    }

    async deleteProduct(productId) {
        try {
            console.log(`Eliminando el producto con ID: ${productId}...\n`);
            const result = await this.productService.deleteProduct(Number(productId));
            console.log('Producto eliminado:');
            console.log(JSON.stringify(result, null, 2));
        } catch (error) {
            console.error('Error al eliminar producto:', error.message);
        }
    }
}