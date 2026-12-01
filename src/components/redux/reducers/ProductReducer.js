import {
    AGREGAR_PRODUCTO_EXITO,
    EDITAR_PRODUCTO_EXITO,
    ELIMINAR_PRODUCTO_EXITO,
    OBTENER_PRODUCTO_EXITO,
    OBTENER_PRODUCTOS_EXITO,
    PRODUCTO_ERROR
} from "../types/ProductTypes"

const initialState = {
    productos:[],
    producto:{},
    total:0,
    error:null
}

const ProductReducer = (state=initialState, action) => {
    let productos;

    switch (action.type) {
        case OBTENER_PRODUCTOS_EXITO:
            return {
                ...state,
                productos:action.payload,
                total:action.payload.length,
                error:null
            }
        case OBTENER_PRODUCTO_EXITO:
            return {
                ...state,
                producto:action.payload,
                error:null
            }
        case AGREGAR_PRODUCTO_EXITO:
            productos = [...state.productos, action.payload];
            console.log("El Producto #" + action.payload.id + " se agregó correctamente!");

            return {
                ...state,
                productos,
                total:productos.length,
                error:null
            }
        case EDITAR_PRODUCTO_EXITO:
            productos = state.productos.map(item => item.id == action.payload.id ? action.payload : item);
            console.log("Se actualizó el Producto #" + action.payload.id);

            return {
                ...state,
                productos,
                error:null
            }
        case ELIMINAR_PRODUCTO_EXITO:
            productos = state.productos.filter(item => item.id != action.payload);
            console.log("Se eliminó el Producto #" + action.payload);

            return {
                ...state,
                productos,
                total:productos.length,
                error:null
            }
        case PRODUCTO_ERROR:
            return {
                ...state,
                error:action.payload
            }
        default:
            return state;
    }
}

export default ProductReducer
