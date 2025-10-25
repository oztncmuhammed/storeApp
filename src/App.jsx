// App.jsx
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import { productsLoader } from "./Components/productsLoader";
import ProductList from "./Components/ProductList";
import ProductDetail from "./Components/ProductDetail";
import ProductAdd from "./Components/ProductAdd";
import { productAction } from "./Components/ProductAdd";
import { productDeleteAction } from "./Components/ProductCard";
import NotFoundPage from "./error/NotFoundPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/products", // anasayfa
        loader: productsLoader,
        element: <ProductList />,
        errorElement: <h2>Ürünler yüklenirken bir hata oluştu!</h2>,
      },
      {
        path: "products/:productId", // burada parametre var
        element: <ProductDetail />, // component
        loader: productsLoader, // loader fonksiyonu buraya bağlı
        action: productDeleteAction, // burada
        errorElement: <NotFoundPage />,
      },
      {
        path: "addproduct",
        element: <ProductAdd />,
        action: productAction,
        errorElement: <h2>Ürün eklenirken bir hata oluştu!</h2>,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
