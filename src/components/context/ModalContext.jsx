import { createContext } from "react";
import Swal from "sweetalert2";

export const ModalContext = createContext();

const ModalContextProvider = ({children}) => {
    const mostrarToast = (tipo, mensaje) => {
        Swal.fire({
            position: "top-end",
            icon: (tipo == "OK") ? "success" : (tipo == "ERROR") ? "error" : "warning",
            title: mensaje,
            showConfirmButton: false,
            timer: 2000
        });
    }

    return <ModalContext.Provider value={{mostrarToast}}>
        {children}
    </ModalContext.Provider>
}

export default ModalContextProvider