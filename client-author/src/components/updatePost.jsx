import { useParams, useNavigate } from "react-router-dom";
import "../styles/updatePost.css";
import { useState, useEffect } from "react";

function UpdatePost() {
  const { id } = useParams();
  const jwtToken = localStorage.getItem("jwt") || "";
  const [updatePostFormData, setUpdatePostFormData] = useState({
    title: "",
    text: "",
  });
  const navigate = useNavigate();
  console.log("ID of Post:", id, typeof id);
  function useFetchPostOfUserById(url) {
    const [postLoadingFlag, setPostLoadingFlag] = useState(true);
    const [postError, setPostError] = useState(null);
    const [postData, setPostData] = useState(null);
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
            setPostData(response.authorPost);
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
    return { postLoadingFlag, postError, postData };
  }
  const { postLoadingFlag, postError, postData } = useFetchPostOfUserById(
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
    console.log(postData);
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
                value={postData.title}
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
                value={postData.text}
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
}

export default UpdatePost;
