import { call, put, takeLatest, takeEvery } from "redux-saga/effects";
import MockAPI from "../../MockAPI";
import {
    AGREGAR_PRODUCTO, AGREGAR_PRODUCTO_EXITO,
    EDITAR_PRODUCTO, EDITAR_PRODUCTO_EXITO,
    ELIMINAR_PRODUCTO, ELIMINAR_PRODUCTO_EXITO,
    OBTENER_PRODUCTO, OBTENER_PRODUCTO_EXITO,
    OBTENER_PRODUCTOS, OBTENER_PRODUCTOS_EXITO,
    PRODUCTO_ERROR
} from "../types/ProductTypes";

function* obtenerProductos() {
    try {
        const { data } = yield call(MockAPI.get, "/productos");
        yield put({ type: OBTENER_PRODUCTOS_EXITO, payload: data });
    } catch (error) {
        yield put({ type: PRODUCTO_ERROR, payload: error.message });
    }
}

function* obtenerProducto(action) {
    try {
        const { data } = yield call(MockAPI.get, `/productos/${action.payload}`);
        yield put({ type: OBTENER_PRODUCTO_EXITO, payload: data });
    } catch (error) {
        yield put({ type: PRODUCTO_ERROR, payload: error.message });
    }
}

function* agregarProducto(action) {
    try {
        const { data } = yield call(MockAPI.post, "/productos", action.payload);
        yield put({ type: AGREGAR_PRODUCTO_EXITO, payload: data });
    } catch (error) {
        yield put({ type: PRODUCTO_ERROR, payload: error.message });
    }
}

function* editarProducto(action) {
    try {
        const { id, producto } = action.payload;
        const { data } = yield call(MockAPI.put, `/productos/${id}`, producto);
        yield put({ type: EDITAR_PRODUCTO_EXITO, payload: data });
    } catch (error) {
        yield put({ type: PRODUCTO_ERROR, payload: error.message });
    }
}

function* eliminarProducto(action) {
    try {
        yield call(MockAPI.delete, `/productos/${action.payload}`);
        yield put({ type: ELIMINAR_PRODUCTO_EXITO, payload: action.payload });
    } catch (error) {
        yield put({ type: PRODUCTO_ERROR, payload: error.message });
    }
}

export function* productSaga() {
    yield takeLatest(OBTENER_PRODUCTOS, obtenerProductos);
    yield takeLatest(OBTENER_PRODUCTO, obtenerProducto);
    yield takeEvery(AGREGAR_PRODUCTO, agregarProducto);
    yield takeEvery(EDITAR_PRODUCTO, editarProducto);
    yield takeEvery(ELIMINAR_PRODUCTO, eliminarProducto);
}
