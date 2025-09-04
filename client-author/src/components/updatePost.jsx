import { useParams } from "react-router-dom";
import "../styles/updatePost.css";

function UpdatePost() {
  const { id } = useParams();
  console.log("ID of Post:", id, typeof id);
  return (
    <div>
      <div className="post-header">Update post</div>
      <div>
        <form>
          <div className="form-row">
            <label htmlFor="title">Title:</label>
            <input
              type="text"
              name="title"
              id="title"
              required
              placeholder="Title of new post"
              minLength="10"
              className="title-field"
            />
          </div>
          <div className="form-row">
            <label htmlFor="text" className="text-label">
              Text:
            </label>
            <textarea
              className="text-field"
              name="text"
              id="text"
              required
              minLength="50"
              placeholder="Text of your post..."
            ></textarea>
          </div>
          <div className="form-row">
            <button className="update-post-button">Update</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdatePost;
