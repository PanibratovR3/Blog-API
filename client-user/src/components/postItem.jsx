import "../styles/postItem.css";
function PostItem({ post }) {
  const dateOfPublishing = new Date(post.dateOfPublishing);
  return (
    <div key={post.id} className="published-posts-item-container">
      <div className="published-posts-item-title">
        <b>{post.title}</b> by{" "}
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
