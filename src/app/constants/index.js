import { Cart, Details, Main } from "../../pages";

export const ROUTES = [
  {
    path: "/",
    element: Main,
  },
  {
    path: "cart",
    element: Cart,
  },
  {
    path: "product/:id",
    element: Details,
  },
];
