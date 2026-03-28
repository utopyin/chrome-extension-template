import { useEffect, useState } from "react";

const App = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(true);
    chrome.runtime.onMessage.addListener((request, _sender, _sendResponse) => {
      console.log("Content script received message:", request);
    });
  }, []);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed right-0 bottom-0 p-4">
      <div className="inline-flex h-16 items-center justify-center rounded-full">
        <div className="inline-flex items-center justify-end rounded-full bg-gradient-to-r from-fuchsia-700 to-blue-400 p-2">
          <div className="inline-flex flex-col justify-center gap-2 self-stretch px-4">
            <div className="font-normal text-base text-white leading-tight tracking-wider">
              Content script overlay — React 19 + Tailwind v4
            </div>
          </div>
          <button
            className="inline-flex cursor-pointer items-start justify-start self-stretch rounded-full bg-white p-4 px-8 text-center font-bold text-base text-black duration-200 hover:bg-gotham-black-50"
            onClick={() => setIsOpen(false)}
            type="button"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
