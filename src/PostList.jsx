import { useContext, useEffect } from "react";
import "./App.css";
import Post from "./Post";
import { PostListContext } from "./PostListContext";
import { SearchContext } from "./SearchContext";
import WelcomeMessage from "./WelcomeMessage";

const PostList = () => {
  const { postList, addInitialData, loadingState, setLoadingState } =
    useContext(PostListContext);
  let SearchList;

  const { term, setTerm, setSearchView, searchView } =
    useContext(SearchContext);
  if (searchView === true) {
    SearchList = postList.filter((post) => post.tags.includes(term));
  } else SearchList = postList;

  useEffect(() => {
    if (SearchList.length === 0) {
      const timer = setTimeout(() => {
        setLoadingState(false);
      }, 2000);

      return () => clearTimeout(timer); // cleanup
    }
  }, [SearchList.length, setLoadingState]);

  return (
    <>
      <div className="flex flex-wrap">
        {SearchList.length === 0 && <WelcomeMessage></WelcomeMessage>}
        {SearchList.map((post) => (
          <Post key={post.id} post={post}></Post>
        ))}
      </div>
    </>
  );
};
export default PostList;
