import { useEffect, useRef, useState } from "react";
import "../styles/home.css";
import { Link } from "react-router-dom";
import PostItem from "./postItem";

function Home() {
  let jwtToken = localStorage.getItem("jwt_author") || "";
  const verificationResult = useRef(null);
  const [errorPublishFlag, setErrorPublishFlag] = useState(false);
  const [errorDeleteFlag, setErrorDeleteFlag] = useState(false);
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
  const handleUnPublishClick = (id) => {
    fetch(`http://localhost:5000/api/author/posts/un-publication/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "applicaiton/json",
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
  const handleLogOutClick = () => {
    localStorage.removeItem("jwt_author");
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
    } else if (
      verificationResult.current.user &&
      verificationResult.current.user.status === "AUTHOR"
    ) {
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
                return (
                  <PostItem
                    key={postItem.id}
                    post={postItem}
                    deleteHandler={handleDeleteClick}
                    publishHandler={handlePublishClick}
                    unPublishHandler={handleUnPublishClick}
                  />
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
