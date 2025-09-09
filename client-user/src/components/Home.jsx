import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/home.css";

function Home() {
  const jwt = localStorage.getItem("jwt") || "";
  const verificationStatus = useRef(null);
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
  const handleLogOutClick = () => {
    localStorage.removeItem("jwt");
    window.location.reload();
  };
  const { verificationLoadingFlag, verificationError } = useVerification(
    "http://localhost:5000/api/user/auth/verification"
  );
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
        </div>
      );
    }
  }
}

export default Home;
