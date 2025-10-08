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
import LoadAllData from "./assets/Components/LoadAllData.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("/heroIoData.json").then((res) => res.json()),
      },
      { path: "apps", Component: Apps },
      { path: "installation", Component: Installation },
      {
        path: "all-data",
        loader: () => fetch("/heroIoData.json").then((res) => res.json()),
        Component: LoadAllData,
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
