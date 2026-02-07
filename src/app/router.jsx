import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/Home/HomePage";
import CartPage from "../pages/Cart/CartPage";
import ShopPage from "../pages/Shop/ShopPage";
import GameDetailPage from "../pages/GameDetail/GameDetailPage";
import SearchResultsPage from "../pages/Search/SearchResultsPage";
import PageContainer from "../components/layout/PageContainer"
import { shopLoader } from "../pages/Shop/ShopLoader";

const router = createBrowserRouter([
  {
    path: "/", 
    element: <PageContainer />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "shop",
        element: <ShopPage />,
        loader: shopLoader
      },
      {
        path: "cart",
        element: <CartPage />,
      },
      {
        path: "game/:id",
        element: <GameDetailPage />,
      },
      {
        path: "search",
        element: <SearchResultsPage />,
      },

    ]
  }
])

export default router;