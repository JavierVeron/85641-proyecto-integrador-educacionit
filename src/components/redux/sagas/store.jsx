import { applyMiddleware, createStore } from "redux";
import createSagaMiddleware from "redux-saga";
import { all } from "redux-saga/effects";
import RootReducer from "../reducers/RootReducer.js";
import { cartSaga } from "./CartSaga.jsx";
import { productSaga } from "./ProductSaga.jsx";

function* rootSaga() {
    yield all([
        cartSaga(),
        productSaga()
    ]);
}

const sagaMiddleware = createSagaMiddleware();
const store = createStore(RootReducer, applyMiddleware(sagaMiddleware));

sagaMiddleware.run(rootSaga);

export default store;
