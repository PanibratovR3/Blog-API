import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../styles/viewPost.css";

function ViewPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const jwt = localStorage.getItem("jwt") || "";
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
    console.log(data);
    return (
      <div>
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
                      <button className="delete-comment-button">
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
