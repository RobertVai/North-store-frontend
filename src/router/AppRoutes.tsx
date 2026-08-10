import { Route, Routes } from "react-router";
import MainLayout from "../components/layout/MainLayout/MainLayout";
import AccountPage from "../pages/AccountPage/AccountPage";
import CartPage from "../pages/CartPage/CartPage";
import CheckoutPage from "../pages/CheckoutPage/CheckoutPage";
import HomePage from "../pages/HomePage/HomePage";
import LoginPage from "../pages/LoginPage/LoginPage";
import NotFoundPage from "../pages/NotFoundPage/NotFoundPage";
import OrderDetailsPage from "../pages/OrderDetailsPage/OrderDetailsPage";
import OrdersPage from "../pages/OrdersPage/OrdersPage";
import ProductPage from "../pages/ProductPage/ProductPage";
import RegisterPage from "../pages/RegisterPage/RegisterPage";
import ShopPage from "../pages/ShopPage/ShopPage";
import WishlistPage from "../pages/WishlistPage/WishlistPage";
import InfoPage from "../pages/InfoPage/InfoPage";
import { routePaths } from "./paths";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />

        <Route path={routePaths.shop} element={<ShopPage />} />

        <Route path={routePaths.product} element={<ProductPage />} />

        <Route path={routePaths.wishlist} element={<WishlistPage />} />

        <Route path={routePaths.cart} element={<CartPage />} />

        <Route path={routePaths.checkout} element={<CheckoutPage />} />

        <Route path={routePaths.login} element={<LoginPage />} />

        <Route path={routePaths.register} element={<RegisterPage />} />

        <Route path={routePaths.account} element={<AccountPage />} />

        <Route path={routePaths.orders} element={<OrdersPage />} />

        <Route path={routePaths.orderDetails} element={<OrderDetailsPage />} />
        <Route path={routePaths.delivery} element={<InfoPage />} />

        <Route path={routePaths.returns} element={<InfoPage />} />

        <Route path={routePaths.sizeGuide} element={<InfoPage />} />

        <Route path={routePaths.contact} element={<InfoPage />} />

        <Route path={routePaths.privacy} element={<InfoPage />} />

        <Route path={routePaths.terms} element={<InfoPage />} />

        <Route path={routePaths.cookies} element={<InfoPage />} />

        <Route path={routePaths.notFound} element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
