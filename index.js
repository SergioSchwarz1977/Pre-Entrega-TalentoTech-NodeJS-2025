import { obtenerProductos, obtenerProductoPorId, agregarProducto, eliminarProductoPorId} from './Servicios/funciones.js';

// Consultar Todos los Productos:
// Si ejecutas npm run start GET products, el programa debe realizar una petición asíncrona a la API y devolver la lista 
// completa de productos en la consola.
// Ejemplo: npm run start GET products

const args = process.argv.slice(2);

if (args[0] === 'GET' && args[1] === 'products' && args.length === 2) {
    obtenerProductos();
} else if (args[0] === 'GET' && args[1] === 'products' && args.length === 3) {
    const id = args[2];
    obtenerProductoPorId(id);
} else if (args[0] === 'POST' && args[1] === 'products' && args.length === 5) {
    const title = args[2];
    const price = args[3];
    const category = args[4];
    agregarProducto(title, price, category);
} else if (args[0] === 'DELETE' && args[1] === 'products' && args.length === 3) {
    const id = args[2];
    eliminarProductoPorId(id);
} else {
    console.log('Uso: npm start + <comando>');
    console.log('Comandos disponibles:');
    console.log('  npm start GET products - Obtiene todos los productos');
    console.log('  npm start GET products <id> - Obtiene un producto por su ID');
    console.log('  npm start POST products <title> <price> <category> - Agrega un nuevo producto');
    console.log('  npm start DELETE products <id> - Elimina un producto por su ID');
}
