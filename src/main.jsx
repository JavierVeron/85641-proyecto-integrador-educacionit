import { createRoot } from 'react-dom/client'
import './index.css'
import "bootstrap-icons/font/bootstrap-icons.css";
import App from './App.jsx'
import { Provider } from "react-redux"
import store from "./components/redux/sagas/store.jsx";
import { OBTENER_PRODUCTOS_ACTION } from "./components/redux/actions/ProductAcions.js";

store.dispatch(OBTENER_PRODUCTOS_ACTION());

createRoot(document.getElementById('root')).render(<Provider store={store}><App /></Provider>)
