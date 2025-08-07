import "./App.css";
import { useRef } from "react";
import { useContext } from "react";
import { PostListContext } from "./PostListContext";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const { addToList } = useContext(PostListContext);
  const getToHome = useNavigate();

  const TITLE = useRef();
  const BODY = useRef();
  const REACTIONS = useRef();
  const TAGS = useRef();

  const handleOnSubmit = (event) => {
    event.preventDefault();
    const title = TITLE.current.value;
    const body = BODY.current.value;
    const reactions = REACTIONS.current.value;
    const tags = TAGS.current.value;
    const id = Date.now();
    TITLE.current.value = "";
    BODY.current.value = "";
    REACTIONS.current.value = "";
    TAGS.current.value = "";
    let post = { id, title, body, reactions, tags };
    addToList(post);
    getToHome("/");
  };

  return (
    <form className="w-full" onSubmit={handleOnSubmit}>
      <div className="mx-5 my-5">
        <label htmlFor="PostTitle" className="form-label">
          Post Title
        </label>
        <input
          required
          ref={TITLE}
          type="text"
          className="w-200 form-control"
          id="PostTitle"
          placeholder="How are you feeling today ?"
        />
      </div>
      <div className="mx-5 my-5">
        <label htmlFor="PostBody" className="form-label">
          Tell us more about it ?
        </label>
        <textarea
          required
          ref={BODY}
          className="form-control"
          rows="4"
          cols="50"
          id="PostBody"
        />
      </div>
      <div className=" mx-5 my-5">
        <label htmlFor="reactionsID" className="form-label">
          Reactions
        </label>
        <input
          required
          ref={REACTIONS}
          type="number"
          className="w-200 form-control"
          id="reactionsID"
          placeholder="How many people reacted ?"
        />
      </div>
      <div className=" mx-5 my-5">
        <label htmlFor="tagsID" className="form-label">
          Tags
        </label>
        <input
          required
          ref={TAGS}
          type="text"
          className="w-200 form-control"
          id="tagsID"
          placeholder="Enter Tags (with a space between them)"
        />
      </div>
      <div className=" mx-5 my-5">
        <button type="submit" className="btn btn-primary d-block">
          Submit
        </button>
      </div>
    </form>
  );
};
export default CreatePost;
