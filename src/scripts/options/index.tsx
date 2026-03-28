import "@/styles/index.css";
import { createRoot } from "react-dom/client";
import Options from "./options";

// biome-ignore lint/style/noNonNullAssertion: -
createRoot(document.getElementById("options-root")!).render(<Options />);
