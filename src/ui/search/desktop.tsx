import SearchVendor from "./search";

const SearchBarDesktop: React.FC = () => {
  return (
    <div className="w-[800px] flex flex-col justify-center items-center">
      <h1 className="px-4 text-center text-3xl font-semibold text-white mb-3 [text-shadow:0_1px_3px_rgba(0,0,0,0.9),0_0_14px_rgba(0,0,0,0.7)] md:text-4xl">
        Plan Your Indian Wedding
      </h1>
      <p className="max-w-xl px-6 text-center text-sm text-white mb-6 [text-shadow:0_1px_3px_rgba(0,0,0,0.9),0_0_14px_rgba(0,0,0,0.7)] md:text-lg">
        Find a wedding date, explore traditions from across India and choose a video invitation to share on WhatsApp.
      </p>
      <div className="w-[90%]">
        <SearchVendor />
      </div>
    </div>
  );
};

export default SearchBarDesktop;
