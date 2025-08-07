import { createContext, useState } from "react";

export const SearchContext = createContext({});

const SearchContextProvider = ({ children }) => {
  const [term, setTerm] = useState("");
  const [searchView, setSearchView] = useState(false);
  return (
    <SearchContext.Provider
      value={{ term, setTerm, searchView, setSearchView }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export default SearchContextProvider;
