import { useContext, useEffect, useRef } from "react";
import { ModalContext } from "../context/ModalContext";

// Muestra un toast cada vez que cambia la notificación {tipo, mensaje} del store.
// La notificación que ya existía al montar el componente se ignora.
const useNotificacion = (notificacion) => {
    const {mostrarToast} = useContext(ModalContext);
    const previa = useRef(notificacion);

    useEffect(() => {
        if (notificacion && notificacion !== previa.current) {
            mostrarToast(notificacion.tipo, notificacion.mensaje);
        }

        previa.current = notificacion;
    }, [notificacion, mostrarToast])
}

export default useNotificacion
