import SearchVendor from "./search";

const SearchBarDesktop: React.FC = () => {
  return (
    <div className="w-[800px] flex flex-col justify-center items-center">
      <h1 className="flex justify-center text-center text-3xl font-semibold text-white mb-10 drop-shadow-lg md:text-4xl">
        Plan your<span className="lg:inline-block hidden ps-2">Dream</span>{" "}
        <span className="ps-2">Wedding</span>
      </h1>
      <div className="w-[90%]">
        <SearchVendor />
      </div>
    </div>
  );
};

export default SearchBarDesktop;
