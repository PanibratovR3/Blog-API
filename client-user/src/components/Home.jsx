import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/home.css";

function Home() {
  const jwt = localStorage.getItem("jwt") || "";
  const verificationStatus = useRef(null);
  const [publishedPosts, setPublishedPosts] = useState(null);
  function useVerification(url) {
    const [verificationLoadingFlag, setVerificationLoadingFlag] =
      useState(true);
    const [verificationError, setVerificationError] = useState(null);
    useEffect(() => {
      fetch(url, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer: ${jwt}`,
        },
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Server error.");
          }
          return response.json();
        })
        .then((response) => {
          verificationStatus.current = response;
        })
        .catch((error) => setVerificationError(error.message))
        .finally(() => setVerificationLoadingFlag(false));
    }, [url]);
    return { verificationLoadingFlag, verificationError };
  }
  function useFetchPublishedPosts(url) {
    const [publishedPostsLoadingFlag, setPublishedPostsLoadingFlag] =
      useState(true);
    const [publishedPostsError, setPublishedPostsError] = useState(null);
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
          setPublishedPosts(response.publishedPosts);
        })
        .catch((error) => setPublishedPostsError(error.message))
        .finally(() => setPublishedPostsLoadingFlag(false));
    }, [url]);
    return { publishedPostsLoadingFlag, publishedPostsError };
  }
  const handleLogOutClick = () => {
    localStorage.removeItem("jwt");
    window.location.reload();
  };
  const { verificationLoadingFlag, verificationError } = useVerification(
    "http://localhost:5000/api/user/auth/verification"
  );
  const { publishedPostsLoadingFlag, publishedPostsError } =
    useFetchPublishedPosts("http://localhost:5000/api/user/posts/");
  if (verificationLoadingFlag) {
    return (
      <div>
        <p>Loading...</p>
      </div>
    );
  } else if (verificationError) {
    return (
      <div>
        <p>Server error has occurred.</p>
      </div>
    );
  } else {
    if ("message" in verificationStatus.current) {
      return (
        <div>
          <h1>Page for users.</h1>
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
      if (publishedPostsLoadingFlag) {
        return (
          <div>
            <h1>Page for users.</h1>
            <div className="log-status">
              <div className="logged-in">
                Welcome, {verificationStatus.current.user.username}
              </div>
              <button onClick={handleLogOutClick} className="log-out-button">
                Log out
              </button>
            </div>
            <p>Loading...</p>
          </div>
        );
      } else if (publishedPostsError) {
        return (
          <div>
            <h1>Page for users.</h1>
            <div className="log-status">
              <div className="logged-in">
                Welcome, {verificationStatus.current.user.username}
              </div>
              <button onClick={handleLogOutClick} className="log-out-button">
                Log out
              </button>
            </div>
            <p>A server has occured during the fetching posts.</p>
          </div>
        );
      } else {
        console.log(publishedPosts);
        return (
          <div>
            <h1>Page for users.</h1>
            <div className="log-status">
              <div className="logged-in">
                Welcome, {verificationStatus.current.user.username}
              </div>
              <button onClick={handleLogOutClick} className="log-out-button">
                Log out
              </button>
            </div>
            <div className="published-posts-container">
              <div className="published-posts-header">Posts</div>
              {publishedPosts.map((publishedPostItem) => {
                const dateOfPublishing = new Date(
                  publishedPostItem.dateOfPublishing
                );
                return (
                  <div
                    key={publishedPostItem.id}
                    className="published-posts-item-container"
                  >
                    <div className="published-posts-item-title">
                      <b>{publishedPostItem.title}</b> by{" "}
                      <i>
                        {publishedPostItem.author.firstName}{" "}
                        {publishedPostItem.author.lastName}
                      </i>
                    </div>
                    <div className="date-publishing">
                      Published: {dateOfPublishing.toLocaleDateString()}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }
    }
  }
}

export default Home;
