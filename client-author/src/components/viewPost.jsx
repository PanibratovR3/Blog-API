import { useParams, useNavigate, Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import "../styles/viewPost.css";

function ViewPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const jwt = localStorage.getItem("jwt_author") || "";
  const [deleteErrorFlag, setDeleteErrorFlag] = useState(false);
  const deleteErrorMessage = useRef(null);
  function useFetchPostWithComments(url) {
    const [data, setData] = useState(null);
    const [loadingFlag, setLoadingFlag] = useState(true);
    const [errorFetch, setErrorFetch] = useState(null);
    useEffect(() => {
      fetch(url, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwt}`,
        },
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Server error.");
          }
          return response.json();
        })
        .then((response) => {
          if ("errorMessage" in response) {
            navigate("/");
          } else {
            setData(response);
          }
        })
        .catch((error) => setErrorFetch(error.message))
        .finally(() => setLoadingFlag(false));
    }, [url]);
    return { data, loadingFlag, errorFetch };
  }
  const handleDeleteCommentClick = (commentId) => {
    fetch(
      `http://localhost:5000/api/author/posts/${id}/comments/${commentId}/`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwt}`,
        },
      }
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server error.");
        }
        return response.json();
      })
      .then((response) => {
        if ("errorMessage" in response) {
          navigate("/");
        } else {
          window.location.reload();
        }
      })
      .catch(() => {
        deleteErrorMessage.current =
          "Server error has occurred during deleting the comment.";
        setDeleteErrorFlag(true);
      });
  };
  const { data, loadingFlag, errorFetch } = useFetchPostWithComments(
    `http://localhost:5000/api/author/posts/${id}/comments/`
  );
  if (loadingFlag) {
    return (
      <div>
        <p>Loading...</p>
      </div>
    );
  } else if (errorFetch) {
    return (
      <div>
        <p>Server error has occured.</p>
      </div>
    );
  } else {
    return (
      <div>
        <div className="to-home-container">
          <Link to={"/"}>
            <button className="to-home-button">To main page</button>
          </Link>
        </div>
        <div className="view-post-header">{data.post.title}</div>
        <div className="view-post-author">
          By {data.post.author.firstName} {data.post.author.lastName} (
          {data.post.author.username})
        </div>
        <div className="view-post-text-container">
          <div className="left-column"></div>
          <div className="central-column">
            <div className="view-post-text">{data.post.text}</div>
            <hr />
            <div className="view-post-comments-header">Comments:</div>
            <div className="error">
              {deleteErrorFlag && deleteErrorMessage.current}
            </div>
            <div className="view-post-comments-container">
              {data.comments.map((commentItem) => {
                const dateOfCreation = new Date(commentItem.dateOfCreation);
                return (
                  <div key={commentItem.id} className="comment-item">
                    <div className="comment-item-author">
                      From {commentItem.author.firstName}{" "}
                      {commentItem.author.lastName} (
                      {commentItem.author.username})
                    </div>
                    <div className="comment-item-date">
                      Posted on: {dateOfCreation.toLocaleDateString()}{" "}
                      {dateOfCreation.toLocaleTimeString()}
                    </div>
                    <div className="comment-item-text">{commentItem.text}</div>
                    <div className="comment-item-options">
                      <button
                        className="delete-comment-button"
                        onClick={() => handleDeleteCommentClick(commentItem.id)}
                      >
                        Delete comment
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="right-column"></div>
        </div>
      </div>
    );
  }
}

export default ViewPost;
