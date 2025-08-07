import { useContext } from "react";
import "./App.css";
import { PostListContext } from "./PostListContext";

const Post = ({ post }) => {
  const { deleteFromList } = useContext(PostListContext);
  let tagArray = post.tags.split(" ");
  return (
    <div className="card mx-10 my-10" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
            {post.reactions}
          </span>
          {post.title}
        </h5>
        <p className="card-text">{post.body}</p>
        <div className="flex gap-3">
          {tagArray.map((tag, index) => (
            <span
              key={index}
              className="badge bg-dark rounded-pill big-badge p-2"
            >
              {tag}
            </span>
          ))}
        </div>
        <button
          type="button"
          className="btn btn-danger mt-4 mb-2"
          onClick={() => deleteFromList(post.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};
export default Post;
