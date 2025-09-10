import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app";

const app = document.getElementById("app");

if (app === null) {
    throw new Error("No app container found");
}

const root = createRoot(app);
root.render(<App />)
