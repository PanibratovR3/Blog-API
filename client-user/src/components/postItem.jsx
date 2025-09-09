import "../styles/postItem.css";
import { Link } from "react-router-dom";
function PostItem({ post }) {
  const dateOfPublishing = new Date(post.dateOfPublishing);
  return (
    <div key={post.id} className="published-posts-item-container">
      <div className="published-posts-item-title">
        <Link to={`/posts/${post.id}`}>
          <b>{post.title}</b>
        </Link>{" "}
        by{" "}
        <i>
          {post.author.firstName} {post.author.lastName} ({post.author.username}
          )
        </i>
      </div>
      <div className="date-publishing">
        Published: {dateOfPublishing.toLocaleDateString()}
      </div>
    </div>
  );
}

export default PostItem;
