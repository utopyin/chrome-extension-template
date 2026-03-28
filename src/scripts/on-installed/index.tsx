import "@/styles/index.css";
import { createRoot } from "react-dom/client";

const OnInstalled = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-900">
      <h1 className="font-semibold text-2xl text-neutral-50">
        Thanks for Installing!
      </h1>
    </div>
  );
};

// biome-ignore lint/style/noNonNullAssertion: -
createRoot(document.getElementById("onInstalled")!).render(<OnInstalled />);
