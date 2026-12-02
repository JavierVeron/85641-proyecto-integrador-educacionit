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
    error:null,
    notificacion:null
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

            return {
                ...state,
                productos,
                total:productos.length,
                error:null,
                notificacion:{tipo:"OK", mensaje:"El Producto #" + action.payload.id + " se agregó correctamente!"}
            }
        case EDITAR_PRODUCTO_EXITO:
            productos = state.productos.map(item => item.id == action.payload.id ? action.payload : item);

            return {
                ...state,
                productos,
                error:null,
                notificacion:{tipo:"OK", mensaje:"Se actualizó el Producto #" + action.payload.id}
            }
        case ELIMINAR_PRODUCTO_EXITO:
            productos = state.productos.filter(item => item.id != action.payload);

            return {
                ...state,
                productos,
                total:productos.length,
                error:null,
                notificacion:{tipo:"OK", mensaje:"Se eliminó el Producto #" + action.payload}
            }
        case PRODUCTO_ERROR:
            return {
                ...state,
                error:action.payload,
                notificacion:{tipo:"ERROR", mensaje:"Error: " + action.payload}
            }
        default:
            return state;
    }
}

export default ProductReducer
