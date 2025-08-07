import "./App.css";
import { TiSocialGithub } from "react-icons/ti";
import "bootstrap/dist/css/bootstrap.min.css";
import { SearchContext } from "./SearchContext";
import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
const Sidebar = () => {
  const { searchView, setSearchView, setTerm, term } =
    useContext(SearchContext);

  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark h-screen"
      style={{ width: "280px" }}
    >
      <a
        href="/"
        className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none"
      >
        <svg className="bi me-2" width="40" height="32">
          <use xlinkHref="#bootstrap"></use>
        </svg>
        <span className="fs-4 flex gap-3">
          <TiSocialGithub className="w-10 h-10" /> BLOGS
        </span>
      </a>

      <hr />
      <ul className="nav nav-pills flex-column mb-auto">
        <li
          className="nav-item"
          onClick={() => {
            setTerm("");
          }}
        >
          <Link
            to="/"
            className={`text-white nav-link ${
              currentPath === "/" ? "active" : ""
            }`}
            aria-current="page"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/create-post"
            className={` text-white nav-link ${
              currentPath === "/create-post" ? "active" : ""
            }`}
          >
            Create Post
          </Link>
        </li>
      </ul>
      <hr />
    </div>
  );
};
export default Sidebar;
