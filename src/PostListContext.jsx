import { createContext, useReducer, useEffect, useState } from "react";

export const PostListContext = createContext({
  postList: [],
  addToList: () => {},
  deleteFromList: () => {},
});

const reducer = (currentList, action) => {
  let newList = currentList;
  if (action.type === "ADD") {
    newList = [action.payload.post, ...currentList];
  } else if (action.type === "DELETE") {
    newList = currentList.filter((post) => post.id !== action.payload.postID);
  } else if (action.type === "ADD_INITIAL") {
    newList = action.payload.posts;
  }

  return newList;
};

const PostListProvider = ({ children }) => {
  const [loadingState, setLoadingState] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    fetch("https://dummyjson.com/posts", { signal })
      .then((res) => res.json())
      .then((data) => {
        const updatedPosts = data.posts.map((post) => ({
          ...post,
          reactions: post.reactions.likes,
          tags: post.tags.join(" "),
          body: post.body.split(" ").slice(0, 30).join(" "), // Convert array to space-separated string
        }));
        addInitialData(updatedPosts);
      })
      .catch((error) => {
        if (error.name === "AbortError") {
          console.log("Fetch aborted");
        } else {
          console.log("Fetch error", error);
        }
      });
    return () => {
      controller.abort();
    };
  }, []);
  const [postList, dispatch] = useReducer(reducer, []);

  const addToList = (post) => {
    dispatch({
      type: "ADD",
      payload: { post },
    });
  };
  const addInitialData = (posts) => {
    dispatch({
      type: "ADD_INITIAL",
      payload: { posts },
    });
  };

  const deleteFromList = (postID) => {
    dispatch({
      type: "DELETE",
      payload: { postID },
    });
  };
  return (
    <PostListContext.Provider
      value={{
        postList,
        addToList,
        deleteFromList,
        addInitialData,
        loadingState,
        setLoadingState,
      }}
    >
      {children}
    </PostListContext.Provider>
  );
};
export default PostListProvider;
