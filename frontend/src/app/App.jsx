import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';

import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

import HomePage from '../pages/HomePage';
import CategoriesPage from '../pages/CategoriesPage';
import CategoryProductsPage from '../pages/CategoryProductsPage';
import ProductsPage from '../pages/ProductsPage';
import SalesPage from '../pages/SalesPage';
import ProductPage from '../pages/ProductPage';
import CartPage from '../pages/CartPage';
import NotFoundPage from '../pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Header />

      <Routes>
        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/categories"
          element={<CategoriesPage />}
        />

        <Route
          path="/categories/:id"
          element={<CategoryProductsPage />}
        />

        <Route
          path="/products"
          element={<ProductsPage />}
        />

        <Route
          path="/products/:id"
          element={<ProductPage />}
        />

        <Route
          path="/sales"
          element={<SalesPage />}
        />

        <Route
          path="/cart"
          element={<CartPage />}
        />

        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
