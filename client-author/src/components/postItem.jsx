import { Link } from "react-router-dom";
import "../styles/postItem.css";
function PostItem({ post, deleteHandler, publishHandler, unPublishHandler }) {
  const createdPostDate = new Date(post.dateOfCreation);
  return (
    <div key={post.id} className="post-row">
      <div className="post-title">
        {post.publishedFlag ? (
          <Link to={`/posts/view-mode/${post.id}`}>{post.title}</Link>
        ) : (
          post.title
        )}
      </div>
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
        <Link to={`/posts/edit-mode/${post.id}`}>
          <button className="edit-post-button">Edit post</button>
        </Link>
      )}
      {!post.publishedFlag ? (
        <button
          className="publish-post-button"
          onClick={() => publishHandler(post.id)}
        >
          Publish
        </button>
      ) : (
        <button
          className="unpublish-post-button"
          onClick={() => unPublishHandler(post.id)}
        >
          Cancel publication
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
