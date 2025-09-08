import { useState, useRef } from "react";
import "../styles/signIn.css";

function SignIn() {
  const [signInFormData, setSignInFormData] = useState({
    userName: "",
    password: "",
  });
  const [errorFlag, setErrorFlag] = useState(false);
  const errorMessage = useRef(null);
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
  };
  return (
    <div>
      <div className="sign-in-header">Sign in</div>
      <div>
        <form>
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
    </div>
  );
}

export default SignIn;
