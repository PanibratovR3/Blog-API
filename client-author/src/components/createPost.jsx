import { useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/createPost.css";

function CreatePost() {
  const verificationStatus = useRef(null);
  const jwt = localStorage.getItem("jwt_author") || "";
  const navigate = useNavigate();
  const [createPostFormData, setCreatePostFormData] = useState({
    title: "",
    text: "",
  });
  const [errorFlag, setErrorFlag] = useState(false);
  const errorMessage = useRef(null);
  function useAuth(url) {
    const [loadingFlag, setLoadingFlag] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
      fetch(url, {
        headers: {
          Authorization: `Bearer ${jwt}`,
          "Content-Type": "application/json",
        },
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Server error.");
          }
          return response.json();
        })
        .then((response) => {
          if ("error" in response) {
            navigate("/");
          } else {
            verificationStatus.current = response.user;
          }
        })
        .catch((error) => setError(error.message))
        .finally(() => setLoadingFlag(false));
    });
    return { loadingFlag, error };
  }
  const { loadingFlag, error } = useAuth(
    "http://localhost:5000/api/author/auth/verification"
  );
  const handleTitleChange = (event) => {
    setCreatePostFormData({
      ...createPostFormData,
      title: event.target.value,
    });
  };
  const handleTextChange = (event) => {
    setCreatePostFormData({
      ...createPostFormData,
      text: event.target.value,
    });
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    fetch("http://localhost:5000/api/author/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt}`,
      },
      body: JSON.stringify(createPostFormData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server error.");
        }
        return response.json();
      })
      .then(() => {
        setCreatePostFormData({
          title: "",
          text: "",
        });
        navigate("/");
      })
      .catch(() => {
        errorMessage.current = "Server error has occured.";
        setErrorFlag(true);
      });
  };
  if (loadingFlag) {
    return <p>Loading...</p>;
  } else if (error) {
    return <p>Server error has occured.</p>;
  } else {
    return (
      <div>
        <div className="to-home-container">
          <Link to={"/"}>
            <button className="to-home-button">To main page</button>
          </Link>
        </div>
        <div className="post-header">Create new post</div>
        <div>
          <form onSubmit={handleSubmit}>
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
                onChange={handleTitleChange}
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
                onChange={handleTextChange}
              ></textarea>
            </div>
            <div className="form-row">
              <button className="create-post-button">Create</button>
            </div>
          </form>
        </div>
        <div className="error">{errorFlag && errorMessage.current}</div>
      </div>
    );
  }
}

export default CreatePost;
