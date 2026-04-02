import React from "react";
import App from "./app/App";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { ROUTES } from "./app/constants";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./app/providers/store";

import "./app/styles/globals.scss";

const root = createRoot(document.getElementById("root"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: ROUTES.map((route) => ({
      path: route.path,
      element: <route.element />,
    })),
  },
]);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>,
);
