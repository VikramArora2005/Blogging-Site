import "./App.css";
import SearchBar from "./SearchBar";
const Navbar = () => {
  return (
    <div className="overflow-hidden navvv">
      <nav className="navvv  w-410 bg-dark flex justify-center items-center">
        <SearchBar></SearchBar>
      </nav>
    </div>
  );
};

export default Navbar;
