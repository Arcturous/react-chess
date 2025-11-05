import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <div className="h-screen w-screen flex items-center justify-center bg-neutral-800 text-neutral-100">
      <App />
    </div>
  </React.StrictMode>
);