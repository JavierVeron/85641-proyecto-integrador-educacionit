import { useDispatch } from "react-redux";
import { AGREGAR_PRODUCTO_CARRITO_ACTION } from "./redux/actions/CartActions";
import { useContext } from "react";
import { ModalContext } from "./context/ModalContext";

const Card = ({item}) => {
    const dispatch = useDispatch();
    const {mostrarToast} = useContext(ModalContext);

    const agregarProductoCarrito = (producto) => {
        dispatch(AGREGAR_PRODUCTO_CARRITO_ACTION(producto));
        mostrarToast("OK", "Se agregó al Carrito el Producto #" + producto.id);
    }

    return (
        <section className="card">
            <img src={item.foto} className="card-img-top" alt={item.nombre} />
            <div className="card-body text-center">
                <h4 className="card-title fw-bold">{item.nombre}</h4>
                <p className="card-text">{item.detalles.substring(0, 70) + "..."}</p>
                <p className="card-text fw-bold">${item.precio}</p>
                <div className="text-center">
                    <button className="btn-solid theme-inverse fw-bold" onClick={() => {agregarProductoCarrito(item)}}>Agregar</button>
                </div>
            </div>
        </section>
    )
}

export default Card