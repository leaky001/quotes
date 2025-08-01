import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/global.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { QuoteProvider } from "./context/QuoteContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <QuoteProvider>
        <App />
        <ToastContainer />
      </QuoteProvider>
    </BrowserRouter>
  </React.StrictMode>
);
