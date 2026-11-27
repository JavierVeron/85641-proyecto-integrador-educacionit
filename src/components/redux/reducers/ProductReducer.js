import { AGREGAR_PRODUCTO, EDITAR_PRODUCTO, ELIMINAR_PRODUCTO, OBTENER_PRODUCTO, OBTENER_PRODUCTOS } from "../types/ProductTypes"
import CursoJSON from "../../../assets/productos.json"

const initialState = {
    productos:CursoJSON,
    producto:{},
    total:CursoJSON.length
}

const ProductReducer = (state=initialState, action) => {
    let id, producto;

    switch (action.type) {
        case OBTENER_PRODUCTOS:
            return {
                ...state
            }
        case OBTENER_PRODUCTO:            
            id = action.payload;            
            state.producto = state.productos.find(item => item.id == id);            

            return {
                ...state
            }
        case AGREGAR_PRODUCTO:
            id = state.productos.length + 1;            
            producto = {id, ...action.payload};            
            state.productos = [...state.productos, producto];
            state.total = state.productos.length;
            console.log("El Producto #" + id + " se agregó correctamente!");

            return {
                ...state
            }
        case EDITAR_PRODUCTO:
            id = action.payload.id;
            const productoActualizado = action.payload.producto;            
            producto = state.productos.find(item => item.id == id);
            producto.nombre = productoActualizado.nombre;
            producto.precio = productoActualizado.precio;
            producto.stock = productoActualizado.stock;
            producto.marca = productoActualizado.marca;
            producto.categoria = productoActualizado.categoria;
            producto.detalles = productoActualizado.detalles;
            producto.foto = productoActualizado.foto;
            producto.envio = productoActualizado.envio;
            state.productos = [...state.productos];
            console.log("Se actualizó el Producto #" + id);

            return {
                ...state
            }
        case ELIMINAR_PRODUCTO:
            id = action.payload;
            const productosActualizados = state.productos.filter(item => item.id != id);            
            state.productos = productosActualizados;
            state.total = state.productos.length;
            console.log("Se eliminó el Producto #" + id);

            return {
                ...state
            }
        default:
            return state;
    }
}

export default ProductReducer