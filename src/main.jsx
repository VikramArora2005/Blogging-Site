import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import PostListProvider from "./PostListContext.jsx";
import SearchContextProvider from "./SearchContext.jsx";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import PostList from "./PostList.jsx";
import CreatePost from "./CreatePost.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <PostList /> },
      { path: "/create-post", element: <CreatePost /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PostListProvider>
      <SearchContextProvider>
        <RouterProvider router={router} />
      </SearchContextProvider>
    </PostListProvider>
  </StrictMode>
);
