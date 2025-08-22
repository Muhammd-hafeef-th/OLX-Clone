import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/Auth.jsx'
import { ItemContextProvider } from './context/item.jsx'
import { BrowserRouter } from 'react-router-dom'
import "@fortawesome/fontawesome-free/css/all.min.css";
import { MyListContextProvider } from './context/MyList.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ItemContextProvider>
          <MyListContextProvider>
            <App />
          </MyListContextProvider>
        </ItemContextProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
