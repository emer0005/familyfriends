const SearchForm = () => {
  return (
    <form role="search">
      <input className="w-150 border border-gray-300 rounded-full px-5 py-6 focus:outline-none text-2xl" type="search" id="search_breeds" name="q" placeholder="search breeds" />
    </form>
  );
};

export default SearchForm;
