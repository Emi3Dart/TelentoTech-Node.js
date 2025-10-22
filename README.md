# Pre-Entrega - Gestor de Productos con Fake Store API

Este proyecto es una pre-entrega que consiste en un gestor de productos que se comunica con la [Fake Store API](https://fakestoreapi.com/). La aplicación está desarrollada en Node.js y utiliza una estructura modular basada en capas (controller, service, repository) para organizar el código.

## Estructura del Proyecto

La estructura de carpetas y archivos es la siguiente:
```
pre_entrega/
├── src/
│ ├── controllers/
│ │ └── productController.js
│ ├── services/
│ │ └── productService.js
│ ├── repositories/
│ │ └── productRepository.js
│ ├── utils/
│ │ └── fetchAPI.js
│ ├── config/
│ │ └── constants.js
│ └── index.js
├── package.json
└── README.md
```

### Descripción de Carpetas y Archivos

#### `src/config/constants.js`
Este archivo contiene constantes que son utilizadas en toda la aplicación. Por ejemplo, la URL base de la API.

```javascript
export const API_BASE_URL = 'https://fakestoreapi.com';
```

#### `src/utils/fetchAPI.js`
Aquí se encuentra la función `fetchAPI` que se encarga de realizar las peticiones HTTP a la API. Esta función es reutilizable y maneja errores.

```javascript
import { API_BASE_URL } from '../config/constants.js';

export async function fetchAPI(endpoint, options = {}) {
    // ... implementación ...
}
```

#### `src/repositories/productRepository.js`
El repositorio se encarga de interactuar directamente con la API (o en un futuro con una base de datos). Aquí se definen los métodos para realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre los productos.

```javascript
import { fetchAPI } from '../utils/fetchAPI.js';

export class ProductRepository {
    async findAll() { /* ... */ }
    async findById(productId) { /* ... */ }
    async create(productData) { /* ... */ }
    async delete(productId) { /* ... */ }
}
```

#### `src/services/productService.js`
La capa de servicio contiene la lógica de negocio. Valida los datos antes de pasarlos al repositorio y aplica reglas de negocio (como validar que el ID sea un número positivo).

```javascript
import { ProductRepository } from '../repositories/productRepository.js';

export class ProductService {
    constructor() {
        this.productRepository = new ProductRepository();
    }

    async getAllProducts() { /* ... */ }
    async getProductById(productId) { /* ... */ }
    async createProduct(title, price, category) { /* ... */ }
    async deleteProduct(productId) { /* ... */ }
}
```

#### `src/controllers/productController.js`
El controlador se encarga de manejar las interacciones del usuario (en este caso, desde la línea de comandos) y de llamar a los métodos correspondientes del servicio. También se encarga de mostrar los resultados y capturar los errores.

```javascript
import { ProductService } from '../services/productService.js';

export class ProductController {
    constructor() {
        this.productService = new ProductService();
    }

    async getAllProducts() { /* ... */ }
    async getProductById(productId) { /* ... */ }
    async createProduct(title, price, category) { /* ... */ }
    async deleteProduct(productId) { /* ... */ }
}
```

#### `src/index.js`
Este es el punto de entrada de la aplicación. Se encarga de parsear los argumentos de la línea de comandos y de llamar al controlador correspondiente.

```javascript
import { ProductController } from './controllers/productController.js';

// ... código para parsear argumentos y llamar a las funciones del controlador ...
```

### Flujo de la Aplicación
1. El usuario ejecuta un comando por línea de comandos (por ejemplo, `npm run start GET products`).
2. El archivo `index.js` parsea los argumentos y determina qué método del controlador llamar.
3. El controlador llama al servicio correspondiente.
4. El servicio aplica la lógica de negocio y llama al repositorio.
5. El repositorio utiliza `fetchAPI` para hacer la petición HTTP.
6. La respuesta fluye de vuelta a través de las capas hasta mostrarse al usuario.

### Cómo Usar
Consultar todos los productos:
```bash
npm run start GET products
```
Consultar un producto por ID:
```bash
npm run start GET products/1
```
Crear un nuevo producto:
```bash
npm run start POST products "Nuevo Producto" 29.99 "electronics"
```
Eliminar un producto por ID:
```bash
npm run start DELETE products/1
```

### Escalabilidad y Futuras Mejoras
- **Base de Datos Propia**: Si en el futuro se migra a una base de datos propia, solo sería necesario modificar la capa de repositorio para que en lugar de usar la Fake Store API, use la base de datos. Las capas de servicio y controlador permanecerían igual.
- **Express.js**: Para convertir esta aplicación en un servidor web, se podrían mantener las capas de servicio y repositorio, y solo cambiar la capa de controlador para manejar objetos `req` y `res` de Express. Además, se agregaría una capa de rutas.
- **Nuevas Funcionalidades**: Para agregar nuevas funcionalidades (como actualizar un producto), se seguiría el mismo patrón: agregar el método en el repositorio, luego en el servicio y finalmente en el controlador.

### Conclusión
Esta estructura modular permite que el código sea mantenible, escalable y fácil de testear. Cada capa tiene una responsabilidad bien definida, lo que facilita la colaboración en equipo y la evolución del proyecto.
