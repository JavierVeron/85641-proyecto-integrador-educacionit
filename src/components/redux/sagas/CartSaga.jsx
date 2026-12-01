import { call, put, takeEvery } from "redux-saga/effects";
import MockAPI from "../../MockAPI";
import { GUARDAR_PEDIDO, GUARDAR_PEDIDO_ERROR, GUARDAR_PEDIDO_EXITO } from "../types/CartTypes";

function* guardarPedido(action) {
    try {
        const { data } = yield call(MockAPI.post, "/pedidos", action.payload);
        yield put({ type: GUARDAR_PEDIDO_EXITO, payload: data });
    } catch (error) {
        yield put({ type: GUARDAR_PEDIDO_ERROR, payload: error.message });
    }
}

export function* cartSaga() {
    yield takeEvery(GUARDAR_PEDIDO, guardarPedido);
}
