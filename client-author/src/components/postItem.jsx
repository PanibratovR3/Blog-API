import { Link } from "react-router-dom";
import "../styles/postItem.css";
function PostItem({ post, deleteHandler, publishHandler }) {
  const createdPostDate = new Date(post.dateOfCreation);
  return (
    <div key={post.id} className="post-row">
      {post.publishedFlag ? (
        <div className="post-title">{post.title}</div>
      ) : (
        <div className="post-title">
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </div>
      )}
      <div className="post-dates">
        <div className="post-date-created">
          Created at: {createdPostDate.toLocaleDateString()}{" "}
          {createdPostDate.toLocaleTimeString()}
        </div>
        {post.dateOfModification && (
          <div className="post-date-updated">
            Updated at: {new Date(post.dateOfModification).toLocaleDateString()}{" "}
            {new Date(post.dateOfModification).toLocaleTimeString()}
          </div>
        )}
        {post.dateOfPublishing && (
          <div className="post-date-published">
            Published at: {new Date(post.dateOfPublishing).toLocaleDateString()}
          </div>
        )}
      </div>
      {!post.publishedFlag && (
        <button
          className="publish-post-button"
          onClick={() => publishHandler(post.id)}
        >
          Publish
        </button>
      )}
      <button
        className="delete-post-button"
        onClick={() => deleteHandler(post.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default PostItem;
