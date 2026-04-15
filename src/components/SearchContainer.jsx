import SearchBtn from "./SearchBtn";
import SearchForm from "./SearchForm";

const SearchContainer = () => {
  return (
    <div className="flex justify-between items-center my-5 px-5">
      <SearchBtn />
      <SearchForm />
    </div>
  );
};

export default SearchContainer;
