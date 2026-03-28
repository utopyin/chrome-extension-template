const Popup = () => {
  return (
    <div className="inline-flex h-44 w-96 flex-col justify-between rounded-xl border border-zinc-800 bg-neutral-900 p-8 shadow">
      <div className="inline-flex items-start justify-center gap-4">
        <div className="inline-flex flex-col items-start justify-start gap-1">
          <div className="font-semibold text-base text-neutral-50 leading-none">
            Chrome Extension Template
          </div>
          <div className="inline-flex items-start justify-start pr-2.5">
            <div className="font-normal text-sm text-zinc-400 leading-tight">
              Built with React 19, Tailwind CSS v4, Vite 6, and TypeScript.
            </div>
          </div>
        </div>
      </div>
      <div className="inline-flex items-start justify-start gap-4">
        <div className="font-normal text-sm text-zinc-400 leading-tight">
          TypeScript
        </div>
        <div className="font-normal text-sm text-zinc-400 leading-tight">
          React 19
        </div>
        <div className="font-normal text-sm text-zinc-400 leading-tight">
          Tailwind CSS v4
        </div>
      </div>
    </div>
  );
};

export default Popup;
