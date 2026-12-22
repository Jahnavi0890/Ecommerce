import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import ProductDetail from "./components/ProductDetail";
import CategoryPage from "./pages/CategoryPage";
import Cart from "./pages/Cart";
import { WishlistProvider } from "./context/WishlistContext";
import Wishlist from "./pages/Wishlist";
import Search from "./pages/Search";
import { OrdersProvider } from "./context/OrdersContext";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Deals from "./pages/Deals";
import NewArrivals from "./pages/NewArrivals";
import Footer from "./components/Footer";
import Checkout from "./pages/Checkout";

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <OrdersProvider>
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <Categories />
                  </>
                }
              />
              <Route path="/category/:name" element={<CategoryPage />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/search" element={<Search />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/login" element={<Login />} />
              <Route path="/deals" element={<Deals />} />
              <Route path="/new-arrivals" element={<NewArrivals />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
            <Footer />
          </BrowserRouter>
        </OrdersProvider>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;