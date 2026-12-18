import { BrowserRouter } from 'react-router-dom'
import AppProviders from './context/AppProviders'
import AppRoutes from './routes/AppRoutes'
import OfferPopup from './components/OfferPopup'

export default function App() {
  return (
    <BrowserRouter>
      <AppProviders>
        <AppRoutes />
      </AppProviders>
      <OfferPopup />
    </BrowserRouter>

    
  )
}
