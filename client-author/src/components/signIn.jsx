import "../styles/signIn.css";
import { useState } from "react";

function SignIn() {
  const [signInData, setSignInData] = useState({
    userName: "",
    password: "",
  });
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
  };
  return (
    <div>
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
    </div>
  );
}

export default SignIn;
