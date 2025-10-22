import { ProductController } from './controllers/productController.js';

const [,, method, resource, ...params] = process.argv;
const productController = new ProductController();

function showHelp() {
    console.log(`
        GESTOR DE PRODUCTOS - FAKE STORE API
        
        Comandos disponibles:
        Consultar todos los productos:
            npm run start GET products

        Consultar un producto por ID:
            npm run start GET products/<productId>
            ejemplo: npm run start GET products/5

        Crear un nuevo producto:
            npm run start POST products <title> <price> <category>
            ejemplo: npm run start POST products "Nuevo Producto" 29.99 "electronics"

        Eliminar un producto por ID:
            npm run start DELETE products/<productId>
            ejemplo: npm run start DELETE products/5
        `);
}

async function processCommand() {
    if (!method || !resource) {
        showHelp();
        process.exit(1);
    }

    const httpMethod = method.toUpperCase();

    switch (httpMethod) {
        case 'GET':
            if (resource.includes('/')) {
                const [, productId] = resource.split('/');
                await productController.getProductById(productId);
            } else if (resource === 'products') {
                await productController.getAllProducts();
            } else {
                console.error('Recurso inválido para el método GET. Usa products o products/<id>');
                showHelp();
                process.exit(1);
            }
            break;
        case 'POST':
            if (resource === 'products') {
                const [title, price, category] = params;
                if (!title || !price || !category) {
                    console.error('Faltan parámetros para crear el producto. Se requieren: npm run start POST products <title> <price> <category>.');
                    showHelp();
                    process.exit(1);
                }
                await productController.createProduct(title, price, category);
            } else {
                console.error('Recurso inválido para el método CREATE. Usa products');
                showHelp();
                process.exit(1);
            }
            break;
        case 'DELETE':
            if (resource.includes('/')) {
                const [, productId] = resource.split('/');
                await productController.deleteProduct(productId);
            } else {
                console.error('Recurso inválido para el método DELETE. Usa products/<id>');
                showHelp();
                process.exit(1);
            }
            break;
        default:
            console.error('Método no soportado.');
            showHelp();
            process.exit(1);
    }
}

processCommand();