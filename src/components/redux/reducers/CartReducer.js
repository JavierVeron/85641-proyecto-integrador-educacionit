import { AGREGAR_PRODUCTO_CARRITO, DECREMENTAR_ITEM_CARRITO, ELIMINAR_PRODUCTO_CARRITO, INCREMENTAR_ITEM_CARRITO, VACIAR_CARRITO } from "../types/CartTypes"
import CursoJSON from "../../../assets/productos.json"

const guardarLS = (carrito) => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

const cargarLS = () => {
    return JSON.parse(localStorage.getItem("carrito")) || [];
}

const initialState = () => {
    const carrito = cargarLS();

    return {
        carrito,
        total:carrito.reduce((acum, item) => acum += item.cantidad, 0),
        suma:carrito.reduce((acum, item) => acum += item.cantidad * item.precio, 0)
    }
} 

const CartReducer = (state = initialState(), action) => {
    let id, producto;

    switch(action.type) {
        case AGREGAR_PRODUCTO_CARRITO:
            id = action.payload;
            producto = state.carrito.find(item => item.id == id);

            if (producto) {
                if (producto.cantidad < producto.stock) {
                    producto.cantidad++;
                }
            } else {
                producto = CursoJSON.find(item => item.id == id);
                producto.cantidad = 1;
                state.carrito = [...state.carrito, producto];
            }

            state.total = state.carrito.reduce((acum, item) => acum += item.cantidad, 0);
            state.suma = state.carrito.reduce((acum, item) => acum += item.cantidad * item.precio, 0);
            guardarLS(state.carrito);

            return {
                ...state
            }
        case ELIMINAR_PRODUCTO_CARRITO:
            id = action.payload;
            const carritoActualizado = state.carrito.filter(item => item.id != id);
            state.carrito = carritoActualizado;
            state.total = carritoActualizado.reduce((acum, item) => acum += item.cantidad, 0);
            state.suma = carritoActualizado.reduce((acum, item) => acum += item.cantidad * item.precio, 0);
            guardarLS(state.carrito);

            return {
                ...state
            }
        case VACIAR_CARRITO:
            state.carrito = [];
            state.total = 0;
            state.suma = 0;
            guardarLS(state.carrito);
            console.log("Se vació el Carrito!");

            return {
                ...state
            }
        case INCREMENTAR_ITEM_CARRITO:
            id = action.payload;
            producto = state.carrito.find(item => item.id == id);    
            
            if (producto.cantidad < producto.stock) {
                console.log("Se incrementó el Stock!");
                producto.cantidad++;
            }

            state.total = state.carrito.reduce((acum, item) => acum += item.cantidad, 0);
            state.suma = state.carrito.reduce((acum, item) => acum += item.cantidad * item.precio, 0);
            guardarLS(state.carrito);

            return {
                ...state
            }
        case DECREMENTAR_ITEM_CARRITO:
            id = action.payload; //4
            producto = state.carrito.find(item => item.id == id);

            if (producto.cantidad > 1) {
                console.log("Se decrementó el Stock!");
                producto.cantidad--;
            }

            state.total = state.carrito.reduce((acum, item) => acum += item.cantidad, 0);
            state.suma = state.carrito.reduce((acum, item) => acum += item.cantidad * item.precio, 0);
            guardarLS(state.carrito);

            return {
                ...state
            }
        default:
            return state;
    }
}

export default CartReducer