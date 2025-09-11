import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import "../styles/post.css";

function Post() {
  const { id } = useParams();
  const verificationStatus = useRef();
  const jwt = localStorage.getItem("jwt_user") || "";
  const [commentFormData, setCommentFormData] = useState({
    text: "",
  });
  const errorMessage = useRef(null);
  const navigate = useNavigate();
  const [errorFlag, setErrorFlag] = useState(false);
  const handleCommentTextInputChange = (event) => {
    setCommentFormData({
      ...commentFormData,
      text: event.target.value,
    });
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    fetch(`http://localhost:5000/api/user/posts/${id}/comments/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt}`,
      },
      body: JSON.stringify(commentFormData),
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
          window.location.reload();
        }
      })
      .catch(() => {
        errorMessage.current = "A server error has occurred.";
        setErrorFlag(true);
      });
  };
  function useFetchPostById(url) {
    const [postData, setPostData] = useState(null);
    const [errorPostData, setErrorPostData] = useState(null);
    const [loadingPostFlag, setLoadingPostFlag] = useState(true);
    useEffect(() => {
      fetch(url, {
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Server error.");
          }
          return response.json();
        })
        .then((response) => setPostData(response))
        .catch((error) => setErrorPostData(error.message))
        .finally(() => setLoadingPostFlag(false));
    }, [url]);
    return { postData, errorPostData, loadingPostFlag };
  }

  function useVerification(url) {
    const [verificationError, setVerificationError] = useState(null);
    const [verificationLoadingFlag, setVerificationLoadingFlag] =
      useState(true);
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
          if ("message" in response) {
            verificationStatus.current = response.message;
          } else {
            verificationStatus.current = response.user;
          }
        })
        .catch((error) => setVerificationError(error.message))
        .finally(() => setVerificationLoadingFlag(false));
    }, [url]);
    return { verificationError, verificationLoadingFlag };
  }

  const { postData, errorPostData, loadingPostFlag } = useFetchPostById(
    `http://localhost:5000/api/user/posts/${id}`
  );
  const { verificationError, verificationLoadingFlag } = useVerification(
    "http://localhost:5000/api/user/auth/verification/"
  );
  if (verificationLoadingFlag) {
    return (
      <div>
        <p>Verification...</p>
      </div>
    );
  } else if (verificationError) {
    return (
      <div>
        <p>An error during verification has occured.</p>
      </div>
    );
  } else {
    if (loadingPostFlag) {
      return (
        <div>
          <p>Loading...</p>
        </div>
      );
    } else if (errorPostData) {
      return (
        <div>
          <p>Server error has occured.</p>
        </div>
      );
    } else {
      const dateOfPublishing = new Date(postData.post.dateOfPublishing);
      return (
        <div>
          <div className="to-home-container">
            <Link to={"/"}>
              <button className="to-home-button">To main page</button>
            </Link>
          </div>
          <div className="post-title">{postData.post.title}</div>
          <div className="post-author">
            Author: {postData.post.author.firstName}{" "}
            {postData.post.author.lastName} ({postData.post.author.username})
          </div>
          <div className="post-date">
            Posted on {dateOfPublishing.toLocaleDateString()}
          </div>
          <div className="post-container">
            <div className="left-column"></div>
            <div className="central-column">
              <div className="post-text">{postData.post.text}</div>
              <hr />
              <div className="error">{errorFlag && errorMessage.current}</div>
              <div className="comments-header">
                Comments: ({postData.comments.length})
                <div className="comments-list">
                  {postData.comments.map((commentItem) => {
                    const dateOfCreation = new Date(commentItem.dateOfCreation);
                    return (
                      <div key={commentItem.id} className="comment-item">
                        <div className="comment-item-author">
                          {commentItem.author.firstName}{" "}
                          {commentItem.author.lastName} (
                          {commentItem.author.username})
                        </div>
                        <div className="comment-item-date">
                          {dateOfCreation.toLocaleDateString()}{" "}
                          {dateOfCreation.toLocaleTimeString()}
                        </div>
                        <div className="comment-item-text">
                          {commentItem.text}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="comments-container">
                {verificationStatus.current.id && (
                  <form onSubmit={handleSubmit}>
                    <div className="form-row">
                      <label htmlFor="text">Text of commentary:</label>
                      <textarea
                        name="text"
                        id="text"
                        required
                        className="comment-text"
                        onChange={handleCommentTextInputChange}
                      ></textarea>
                    </div>
                    <div className="form-row">
                      <button className="comment-submit">Post comment</button>
                    </div>
                  </form>
                )}
              </div>
            </div>
            <div className="right-column"></div>
          </div>
        </div>
      );
    }
  }
}

export default Post;
