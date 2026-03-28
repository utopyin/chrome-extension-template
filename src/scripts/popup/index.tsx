import "@/styles/index.css";
import { createRoot } from "react-dom/client";
import Popup from "./popup";

// biome-ignore lint/style/noNonNullAssertion: -
createRoot(document.getElementById("popup-root")!).render(<Popup />);
