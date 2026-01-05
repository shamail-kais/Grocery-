import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./MocUserManagementSystem/Layout.jsx";
import Items from "./MocUserManagementSystem/pages/Items.jsx";
import DashBoard from "./MocUserManagementSystem/pages/DashBoard.jsx";
import { createRoot } from "react-dom/client"; // ✅ important
import Reports from "./MocUserManagementSystem/pages/Reports.jsx";
import Orders from "./MocUserManagementSystem/pages/Orders.jsx";
import Settings from "./MocUserManagementSystem/pages/Settings.jsx";
import Stocks from "./MocUserManagementSystem/pages/Stocks.jsx";
import BillingPage from "./MocUserManagementSystem/pages/BillingPage.jsx";
import Sales from "./MocUserManagementSystem/pages/Sales.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "dashboard", element: <DashBoard /> },
      { path: "products", element: <Items /> },
      { path: "reports", element: <Reports /> },
      { path: "orders", element: <Orders /> },
      { path: "settings", element: <Settings /> },
      { path: "stocks", element: <Stocks /> },
      { path: "billing", element: <BillingPage /> },
       { path: "sales", element: <Sales /> },

    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
