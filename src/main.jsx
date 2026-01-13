import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppComponent from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './components/redux/store/Store.jsx'
import { AuthProvider } from './components/molecules/AuthProvider/AuthProvider.jsx'


createRoot(document.getElementById('ecommerce-root')).render(
  <StrictMode>
    <BrowserRouter>

      <Provider store={store} >
        <AuthProvider>
          <AppComponent />
        </AuthProvider>
      </Provider>
    </BrowserRouter>
  </StrictMode >,
)
