import { AGREGAR_PRODUCTO_CARRITO, DECREMENTAR_ITEM_CARRITO, ELIMINAR_PRODUCTO_CARRITO, GUARDAR_PEDIDO_ERROR, GUARDAR_PEDIDO_EXITO, INCREMENTAR_ITEM_CARRITO, LIMPIAR_PEDIDO, VACIAR_CARRITO } from "../types/CartTypes"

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
        suma:carrito.reduce((acum, item) => acum += item.cantidad * item.precio, 0),
        idPedido:0,
        errorPedido:null,
        notificacion:null
    }
}

const CartReducer = (state = initialState(), action) => {
    let id, producto, notificacion;

    switch(action.type) {
        case AGREGAR_PRODUCTO_CARRITO:
            id = action.payload.id;
            producto = state.carrito.find(item => item.id == id);

            if (producto) {
                if (producto.cantidad < producto.stock) {
                    producto.cantidad++;
                }
            } else {
                producto = {...action.payload, cantidad:1};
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
                ...state,
                notificacion:{tipo:"OK", mensaje:"Se eliminó del Carrito el Producto #" + id}
            }
        case VACIAR_CARRITO:
            state.carrito = [];
            state.total = 0;
            state.suma = 0;
            guardarLS(state.carrito);

            return {
                ...state,
                notificacion:{tipo:"OK", mensaje:"Se vació el Carrito!"}
            }
        case INCREMENTAR_ITEM_CARRITO:
            id = action.payload;
            producto = state.carrito.find(item => item.id == id);
            notificacion = state.notificacion;

            if (producto.cantidad < producto.stock) {
                producto.cantidad++;
                notificacion = {tipo:"OK", mensaje:"Se incrementó la cantidad del Producto #" + id};
            } else {
                notificacion = {tipo:"AVISO", mensaje:"No hay más stock del Producto #" + id};
            }

            state.total = state.carrito.reduce((acum, item) => acum += item.cantidad, 0);
            state.suma = state.carrito.reduce((acum, item) => acum += item.cantidad * item.precio, 0);
            guardarLS(state.carrito);

            return {
                ...state,
                notificacion
            }
        case DECREMENTAR_ITEM_CARRITO:
            id = action.payload; //4
            producto = state.carrito.find(item => item.id == id);

            notificacion = state.notificacion;

            if (producto.cantidad > 1) {
                producto.cantidad--;
                notificacion = {tipo:"OK", mensaje:"Se decrementó la cantidad del Producto #" + id};
            }

            state.total = state.carrito.reduce((acum, item) => acum += item.cantidad, 0);
            state.suma = state.carrito.reduce((acum, item) => acum += item.cantidad * item.precio, 0);
            guardarLS(state.carrito);

            return {
                ...state,
                notificacion
            }
        case GUARDAR_PEDIDO_EXITO:
            guardarLS([]);

            return {
                carrito:[],
                total:0,
                suma:0,
                idPedido:action.payload.id,
                errorPedido:null,
                notificacion:{tipo:"OK", mensaje:"El pedido #" + action.payload.id + " se realizó correctamente!"}
            }
        case GUARDAR_PEDIDO_ERROR:
            return {
                ...state,
                errorPedido:action.payload,
                notificacion:{tipo:"ERROR", mensaje:"No se pudo guardar el pedido: " + action.payload}
            }
        case LIMPIAR_PEDIDO:
            return {
                ...state,
                idPedido:0,
                errorPedido:null
            }
        default:
            return state;
    }
}

export default CartReducer