import { useContext, useRef, useState } from "react";
import { SearchContext } from "./SearchContext";
const SearchBar = () => {
  const { setTerm, setSearchView, term, searchView } =
    useContext(SearchContext);

  if (term === "") {
    setSearchView(false);
  } else {
    setSearchView(true);
  }
  return (
    <>
      <form className="d-flex" role="search">
        <input
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          className="form-control me-2 text-black border-8 border-black"
          type="search"
          placeholder="Enter tags"
          aria-label="Search"
        />
      </form>
    </>
  );
};
export default SearchBar;
