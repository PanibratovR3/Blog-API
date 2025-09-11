import "../styles/signIn.css";
import { useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";

function SignIn() {
  const [signInData, setSignInData] = useState({
    userName: "",
    password: "",
  });
  const [errorFlag, setErrorFlag] = useState(false);
  const errorMessage = useRef(null);
  const navigate = useNavigate();
  const handleUserNameChange = (event) => {
    setSignInData({
      ...signInData,
      userName: event.target.value,
    });
  };
  const handlePasswordChange = (event) => {
    setSignInData({
      ...signInData,
      password: event.target.value,
    });
  };
  const handleSignInSubmit = (event) => {
    event.preventDefault();
    fetch("http://localhost:5000/api/author/auth/sign-in", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(signInData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server error.");
        }
        return response.json();
      })
      .then((response) => {
        if ("error" in response) {
          errorMessage.current = response.error;
          setErrorFlag(true);
        } else {
          localStorage.setItem("jwt_author", response.token);
          setSignInData({
            userName: "",
            password: "",
          });
          navigate("/");
        }
      })
      .catch(() => {
        errorMessage.current = "A server error has occured.";
        setErrorFlag(true);
      });
  };
  return (
    <div>
      <div className="to-home-container">
        <Link to={"/"}>
          <button className="to-home-button">To main page</button>
        </Link>
      </div>
      <div className="sign-in-header">Sign in</div>
      <div>
        <form onSubmit={handleSignInSubmit}>
          <div className="form-row">
            <label htmlFor="userName">Username:</label>
            <input
              type="email"
              name="userName"
              id="userName"
              required
              placeholder="jdoe@mail.com"
              onChange={handleUserNameChange}
            />
          </div>
          <div className="form-row">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              name="password"
              id="password"
              required
              onChange={handlePasswordChange}
            />
          </div>
          <div className="form-row">
            <button className="sign-in-button-submit">Sign in</button>
          </div>
        </form>
      </div>
      <div className="error">{errorFlag && errorMessage.current}</div>
    </div>
  );
}

export default SignIn;
