import { useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/signIn.css";

function SignIn() {
  const [signInFormData, setSignInFormData] = useState({
    userName: "",
    password: "",
  });
  const [errorFlag, setErrorFlag] = useState(false);
  const errorMessage = useRef(null);
  const navigate = useNavigate();
  const handleUserNameInputChange = (event) => {
    setSignInFormData({
      ...setSignInFormData,
      userName: event.target.value,
    });
  };
  const handlePasswordInputChange = (event) => {
    setSignInFormData({
      ...signInFormData,
      password: event.target.value,
    });
  };
  const handleSignInSubmit = (event) => {
    event.preventDefault();
    fetch("http://localhost:5000/api/user/auth/sign-in/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(signInFormData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server error");
        }
        return response.json();
      })
      .then((response) => {
        if ("errorMessage" in response) {
          errorMessage.current = response.errorMessage;
          setErrorFlag(true);
        } else {
          localStorage.setItem("jwt_user", response.token);
          navigate("/");
        }
      })
      .catch(() => {
        errorMessage.current = "Server error has occured.";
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
              onChange={handleUserNameInputChange}
            />
          </div>
          <div className="form-row">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              name="password"
              id="password"
              required
              onChange={handlePasswordInputChange}
            />
          </div>
          <div className="form-row">
            <button className="sign-in-button-submit">Sign In</button>
          </div>
        </form>
      </div>
      <div className="error">{errorFlag && errorMessage.current}</div>
    </div>
  );
}

export default SignIn;
