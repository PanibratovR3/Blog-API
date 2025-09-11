import { useParams, useNavigate, Link } from "react-router-dom";
import "../styles/updatePost.css";
import { useState, useEffect, useRef } from "react";

function UpdatePost() {
  const { id } = useParams();
  const jwtToken = localStorage.getItem("jwt_author") || "";
  const navigate = useNavigate();
  const [updatePostFormData, setUpdatePostFormData] = useState({
    title: "",
    text: "",
  });
  const errorMessage = useRef(null);
  const [errorFlag, setErrorFlag] = useState(false);
  function useFetchPostOfUserById(url) {
    const [postLoadingFlag, setPostLoadingFlag] = useState(true);
    const [postError, setPostError] = useState(null);
    useEffect(() => {
      fetch(url, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwtToken}`,
        },
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Server error");
          }
          return response.json();
        })
        .then((response) => {
          if ("message" in response) {
            navigate("/");
          } else {
            setUpdatePostFormData({
              ...updatePostFormData,
              title: response.authorPost.title,
              text: response.authorPost.text,
            });
          }
        })
        .catch((error) => setPostError(error.message))
        .finally(() => setPostLoadingFlag(false));
    }, [url]);
    return { postLoadingFlag, postError };
  }
  const handleTitleChange = (event) => {
    setUpdatePostFormData({
      ...updatePostFormData,
      title: event.target.value,
    });
  };
  const handleTextChange = (event) => {
    setUpdatePostFormData({
      ...updatePostFormData,
      text: event.target.value,
    });
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    fetch(`http://localhost:5000/api/author/posts/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwtToken}`,
      },
      body: JSON.stringify(updatePostFormData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server error.");
        }
        return response.json();
      })
      .then(() => {
        setUpdatePostFormData({
          title: "",
          text: "",
        });
        navigate("/");
      })
      .catch(() => {
        errorMessage.current = "Server error has occurred.";
        setErrorFlag(true);
      });
  };
  const { postLoadingFlag, postError } = useFetchPostOfUserById(
    `http://localhost:5000/api/author/posts/${id}`
  );
  if (postLoadingFlag) {
    return (
      <div>
        <p>Loading...</p>
      </div>
    );
  } else if (postError) {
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
        <div className="post-header">Update post</div>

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
                value={updatePostFormData.title}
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
                value={updatePostFormData.text}
                onChange={handleTextChange}
              ></textarea>
            </div>
            <div className="form-row">
              <button className="update-post-button">Update</button>
            </div>
          </form>
        </div>
        <div className="error">{errorFlag && errorMessage.current}</div>
      </div>
    );
  }
}

export default UpdatePost;
