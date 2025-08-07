import { useContext } from "react";
import "./App.css";
import { PostListContext } from "./PostListContext";
const WelcomeMessage = ({ onGetPostClick }) => {
  const { loadingState, setLoadingState } = useContext(PostListContext);
  if (loadingState === true) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-90 mx-200 mt-10">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }
  return (
    <center>
      <h1 className="noPosts">There are no Posts</h1>
    </center>
  );
};
export default WelcomeMessage;
