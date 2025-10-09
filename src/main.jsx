import { Component, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./assets/Components/Root.jsx";
import Home from "./assets/Components/Home.jsx";
import Apps from "./assets/Components/Apps.jsx";
import Installation from "./assets/Components/Installation.jsx";
import AppsDetails from "./assets/Components/AppsDetails.jsx";
import ErrorPage from "./assets/Components/ErrorPage.jsx";
import AppsNotFound from "./assets/Components/AppsNotFound.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("/heroIoData.json").then((res) => res.json()),
      },
      {
        path: "apps",
        loader: () => fetch("/heroIoData.json").then((res) => res.json()),
        Component: Apps,
      },

      {
        path: "/installation",
        element: <Installation />,
      },
      {
        path: "/appsDetails/:id",
        loader: () => fetch("/heroIoData.json").then((res) => res.json()),
        element: <AppsDetails />,
        errorElement: <AppsNotFound />,
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
