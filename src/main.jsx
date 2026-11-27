import { createRoot } from 'react-dom/client'
import './index.css'
import "bootstrap-icons/font/bootstrap-icons.css";
import App from './App.jsx'
import { createStore } from "redux";
import { Provider } from "react-redux"
import RootReducer from './components/redux/reducers/RootReducer.js';

const store = createStore(RootReducer);

createRoot(document.getElementById('root')).render(<Provider store={store}><App /></Provider>)
