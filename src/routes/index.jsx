import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import Salohiddin from "../pages/Salohiddin";
import Odiljon from "../pages/Odiljon";
import Asatbek from "../pages/Asatbek";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "salohiddin",
        element: <Salohiddin />,
      },
      {
        path: "odiljon",
        element: <Odiljon />,
      },
      {
        path: "asatbek",
        element: <Asatbek />,
      },
    ],
  },
]);
