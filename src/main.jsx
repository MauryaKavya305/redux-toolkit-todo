
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Import Provider from react-redux
// Provider makes the Redux store available to all components
import { Provider } from 'react-redux'
import {store} from './app/store'


createRoot(document.getElementById('root')).render(

  // Provider wraps the entire App
  // This allows any component inside App
  // to access Redux using useSelector and useDispatch
  <Provider store={store}>
    <App />
  </Provider>,
)
