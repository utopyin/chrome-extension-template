const Options = () => {
  return (
    <div className="flex flex-col gap-2">
      <input
        className="inline-flex h-24 w-96 items-center justify-between rounded-md border border-zinc-900 bg-gotham-black-800 py-2 pr-14 pl-8 placeholder-shown:border-gotham-black-400 focus:border-green-500 focus:ring-1 focus:ring-green-500"
        placeholder="First Name"
      />
      <input
        className="inline-flex h-24 w-96 items-center justify-between rounded-md border border-zinc-900 bg-gotham-black-800 py-2 pr-14 pl-8 placeholder-shown:border-gotham-black-400 focus:border-green-500 focus:ring-1 focus:ring-green-500"
        placeholder="Last Name"
      />
      <input
        className="inline-flex h-24 w-96 items-center justify-between rounded-md border border-zinc-900 bg-gotham-black-800 py-2 pr-14 pl-8 placeholder-shown:border-gotham-black-400 focus:border-green-500 focus:ring-1 focus:ring-green-500"
        placeholder="you@example.com"
      />
    </div>
  );
};

export default Options;
