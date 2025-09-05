import { useEffect, useRef, useState } from "react";
import "../styles/home.css";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  let jwtToken = localStorage.getItem("jwt") || "";
  const verificationResult = useRef(null);
  const [errorPublishFlag, setErrorPublishFlag] = useState(false);
  const [errorDeleteFlag, setErrorDeleteFlag] = useState(false);
  const navigate = useNavigate();
  function useAuth(url) {
    const [loadingFlag, setLoadingFlag] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
      fetch(url, {
        headers: {
          Authorization: `Bearer: ${jwtToken}`,
        },
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Server error");
          } else {
            return response.json();
          }
        })
        .then((jsonResponse) => (verificationResult.current = jsonResponse))
        .catch((error) => setError(error.message))
        .finally(() => setLoadingFlag(false));
    }, [url]);
    return { loadingFlag, error };
  }
  function useFetchPostsOfUser(url) {
    const [loadingPostsFlag, setLoadingPostsFlag] = useState(true);
    const [postsError, setPostsError] = useState(null);
    const [posts, setPosts] = useState(null);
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
          } else {
            return response.json();
          }
        })
        .then((response) => {
          if ("authorPosts" in response) {
            setPosts(response.authorPosts);
          }
        })
        .catch((error) => setPostsError(error.message))
        .finally(() => setLoadingPostsFlag(false));
    }, [url]);
    return { loadingPostsFlag, postsError, posts };
  }
  const handlePublishClick = (id) => {
    fetch(`http://localhost:5000/api/author/posts/publication/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwtToken}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server error.");
        }
        return response.json();
      })
      .then(() => {
        window.location.reload();
      })
      .catch(() => setErrorPublishFlag(true));
  };
  const handleDeleteClick = (id) => {
    fetch(`http://localhost:5000/api/author/posts/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwtToken}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server error.");
        }
        return response.json();
      })
      .then(() => {
        window.location.reload();
      })
      .catch(() => setErrorDeleteFlag(true));
  };
  const handleLogOutClick = (event) => {
    localStorage.removeItem("jwt");
    window.location.reload();
  };
  const { loadingFlag, error } = useAuth(
    "http://localhost:5000/api/author/auth/verification"
  );
  const { loadingPostsFlag, postsError, posts } = useFetchPostsOfUser(
    "http://localhost:5000/api/author/posts"
  );
  if (loadingFlag) {
    return (
      <div>
        <p>Loading...</p>
      </div>
    );
  } else if (error) {
    return (
      <div>
        <p>Server error was encountered.</p>
      </div>
    );
  } else {
    if (verificationResult.current.message) {
      return (
        <div>
          <h1>Page for authors.</h1>
          <div className="log-status">
            <div className="not-logged-in">You are not logged in.</div>
            <Link to="/sign-in">
              <button className="sign-in-button">Sign in</button>
            </Link>
          </div>
          <div className="sign-in-status">
            <div className="sign-in-text">Don't have an account?</div>
            <Link to="/sign-up">
              <button className="sign-up-button">Sign up</button>
            </Link>
          </div>
        </div>
      );
    } else {
      if (loadingPostsFlag) {
        return (
          <div>
            <h1>Page for authors.</h1>
            <div className="log-status">
              <div className="logged-in">
                Welcome, <i>{verificationResult.current.user.username}</i>.
              </div>
              <button className="log-out-button" onClick={handleLogOutClick}>
                Log out
              </button>
            </div>
            <div className="new-post-container">
              <Link to="/create-post">
                <button className="new-post-button">Create new post.</button>
              </Link>
            </div>
            <div className="posts">
              <div className="posts-header">Loading...</div>
            </div>
          </div>
        );
      } else if (postsError) {
        <div>
          <h1>Page for authors.</h1>
          <div className="log-status">
            <div className="logged-in">
              Welcome, <i>{verificationResult.current.user.username}</i>.
            </div>
            <button className="log-out-button" onClick={handleLogOutClick}>
              Log out
            </button>
          </div>
          <div className="new-post-container">
            <Link to="/create-post">
              <button className="new-post-button">Create new post.</button>
            </Link>
          </div>
          <div className="posts">
            <div className="posts-header">A server error occured.</div>
          </div>
        </div>;
      } else if (posts) {
        return (
          <div>
            <h1>Page for authors.</h1>
            <div className="log-status">
              <div className="logged-in">
                Welcome, <i>{verificationResult.current.user.username}</i>.
              </div>
              <button className="log-out-button" onClick={handleLogOutClick}>
                Log out
              </button>
            </div>
            <div className="new-post-container">
              <Link to="/create-post">
                <button className="new-post-button">Create new post.</button>
              </Link>
            </div>
            <div className="posts">
              <div className="posts-header">Your posts.</div>
              {posts.map((postItem) => {
                const createdPostDate = new Date(postItem.dateOfCreation);
                return (
                  <div key={postItem.id} className="post-row">
                    {postItem.publishedFlag ? (
                      <div className="post-title">{postItem.title}</div>
                    ) : (
                      <div className="post-title">
                        <Link to={`/posts/${postItem.id}`}>
                          {postItem.title}
                        </Link>
                      </div>
                    )}
                    <div className="post-dates">
                      <div className="post-date-created">
                        Created at: {createdPostDate.toLocaleDateString()}{" "}
                        {createdPostDate.toLocaleTimeString()}
                      </div>
                      {postItem.dateOfModification && (
                        <div className="post-date-updated">
                          Updated at:{" "}
                          {new Date(
                            postItem.dateOfModification
                          ).toLocaleDateString()}{" "}
                          {new Date(
                            postItem.dateOfModification
                          ).toLocaleTimeString()}
                        </div>
                      )}
                      {postItem.dateOfPublishing && (
                        <div className="post-date-published">
                          Published at:{" "}
                          {new Date(
                            postItem.dateOfPublishing
                          ).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                    {!postItem.publishedFlag && (
                      <button
                        className="publish-post-button"
                        onClick={() => handlePublishClick(postItem.id)}
                      >
                        Publish
                      </button>
                    )}
                    <button
                      className="delete-post-button"
                      onClick={() => handleDeleteClick(postItem.id)}
                    >
                      Delete
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="error publish">
              {errorPublishFlag &&
                "Server error has occurred during publishing."}
            </div>
            <div className="error publish">
              {errorDeleteFlag && "Server error has occurred during deleting."}
            </div>
          </div>
        );
      }
    }
  }
}

export default Home;
