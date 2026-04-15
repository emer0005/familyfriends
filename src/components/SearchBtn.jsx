import { IoSearch } from "react-icons/io5";

const SearchBtn = () => {
  return (
    <div className="w-22 h-22 bg-red-200 rounded-full flex items-center justify-center cursor-pointer">
      <IoSearch className="scale-x-[-1] w-15 h-15 text-white" />
    </div>
  );
};

export default SearchBtn;
