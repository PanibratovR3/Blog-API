import "../styles/signUp.css";
import { useState } from "react";

function SignUp() {
  const [signUpData, setSignUpData] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    password: "",
  });
  const handleFirstNameInputChange = (event) => {
    setSignUpData({
      ...signUpData,
      firstName: event.target.value,
    });
  };
  const handleLastNameInputChange = (event) => {
    setSignUpData({
      ...signUpData,
      lastName: event.target.value,
    });
  };
  const handleUserNameInputChange = (event) => {
    setSignUpData({
      ...signUpData,
      userName: event.target.value,
    });
  };
  const handlePasswordInputChange = (event) => {
    setSignUpData({
      ...signUpData,
      password: event.target.value,
    });
  };
  return (
    <div>
      <div className="sign-up-header">Sign up</div>
      <div>
        <form>
          <div className="form-row">
            <label htmlFor="firstName">First name:</label>
            <input
              type="text"
              id="firstName"
              minLength="3"
              maxLength="10"
              pattern="[a-zA-Z]+"
              name="firstName"
              placeholder="John"
              onChange={handleFirstNameInputChange}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="lastName">Last name:</label>
            <input
              type="text"
              id="lastName"
              minLength="3"
              maxLength="10"
              pattern="[a-zA-Z]+"
              name="lastName"
              placeholder="Doe"
              onChange={handleLastNameInputChange}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="userName">Username:</label>
            <input
              type="email"
              id="userName"
              name="userName"
              placeholder="jdoe@mail.com"
              onChange={handleUserNameInputChange}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              pattern="^\S*$"
              title="No spaces within the input."
              minLength="5"
              maxLength="10"
              onChange={handlePasswordInputChange}
              required
            />
          </div>
          <div className="form-row">
            <button>Sign Up</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
