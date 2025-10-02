const rojo = '\x1b[31m';
const verde = '\x1b[32m';
const reset = '\x1b[0m';
const azul = '\x1b[34m';


export async function obtenerProductos(){
    try {
        const respuesta = await fetch('https://fakestoreapi.com/products',{
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const productos = await respuesta.json();
        console.log("\x1b[32m Productos obtenidos: \x1b[32m" , productos)
        return productos;       
    } catch (error) {
        console.log("No se pudieron obtener los productos" , error);
    }

}

export async function obtenerProductoPorId(id){
    try {
        const respuesta = await fetch(`https://fakestoreapi.com/products/${id}`,{
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const producto = await respuesta.json();
        console.log("\x1b[32m Producto obtenido por ID: \x1b[32m" , producto)
        return producto;       
    } catch (error) {
        console.log("No se pudo obtener el producto" , error);
    }

}   
export async function agregarProducto(title, price, category){
    try {
        const nuevoProducto = {
            title: title,
            price: price,
            category: category
        };  
        const respuesta = await fetch('https://fakestoreapi.com/products',{
            method: 'POST',
            body: JSON.stringify(nuevoProducto),
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const productoCreado = await respuesta.json();
        console.log('\x1b[34m Producto creado con exito: \x1b[34m' , productoCreado)
        return productoCreado;       
    } catch (error) {
        console.log("No se pudo crear el producto" , error);
    }

}   

export async function eliminarProductoPorId(id){
    try {
        const respuesta = await fetch(`https://fakestoreapi.com/products/${id}`,{
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const productoEliminado = await respuesta.json();
        console.log('\x1b[31mProducto eliminado con exito: \x1b[0m' ,productoEliminado)        
    } catch (error) {
        console.log("No se pudo eliminar el producto" , error);
    }

}