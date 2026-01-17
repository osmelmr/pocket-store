import { createBrowserRouter } from "react-router";
import { AdminLayout } from "./layouts/AdminLayout";
import { AdminDashboard } from "./pages/AdminDashboard";
import { ProductList } from "./pages/ProductList";
import { ProductCreate } from "./pages/ProductCreate";
import { ProductEdit } from "./pages/ProductEdit";
import Tests from "./pages/Tests";
import { Store } from "./pages/Store";
import { Login } from "./pages/Login";

export const router = createBrowserRouter([
  {
    path: "",
    element: <h1>Juan</h1>,
  },
  {
    path: "tests",
    element: <Tests />,
  },
  {
    path: "store",
    element: <Store />,
  },
  {
    path: "login",
    element: <Login />,
  },
  {
    path: "admin",
    element: <AdminLayout />,
    children: [
      {
        path: "",
        element: <AdminDashboard />,
      },
      {
        path: "products",
        element: <ProductList />,
      },
      {
        path: "products/create",
        element: <ProductCreate />,
      },
      {
        path: "products/:id/edit",
        element: <ProductEdit />,
      },
    ],
  },
]);
