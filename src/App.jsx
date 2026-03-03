import CartPage from './pages/CartPage';
import CategoryPage from './pages/CategoryPage';
import CheckoutPage from './pages/CheckoutPage';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import { AppProvider, useAppContext } from './context/AppContext';
import HomePage from './pages/HomePage';
import OrderDetailsPage from './pages/OrderDetailsPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import ProductPage from './pages/ProductPage';
import ThankYouOrderPage from './pages/ThankYouOrderPage';

const pageMap = {
  '/': HomePage,
  '/home': HomePage,
  '/product': ProductPage,
  '/category': CategoryPage,
  '/cart': CartPage,
  '/checkout': CheckoutPage,
  '/orderconfirmation': ThankYouOrderPage,
  '/orderhistory': OrderHistoryPage,
  '/orderdetails': OrderDetailsPage,
};

function AppLayout() {
  const { currentPath } = useAppContext();
  const normalizedPath = currentPath.toLowerCase();
  const ActivePage = pageMap[normalizedPath] || HomePage;

  return (
    <>
      <SiteHeader />
      <ActivePage />
      <SiteFooter />
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <AppLayout />
    </AppProvider>
  );
}

export default App;
