import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";

import { getRouter } from "../src/router";
import "../src/styles.css";

const element = document.getElementById("root");
if (!element) throw new Error("Missing root element");
createRoot(element).render(<RouterProvider router={getRouter()} />);
