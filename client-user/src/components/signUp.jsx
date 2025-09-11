import { useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/signUp.css";

function SignUp() {
  const [signUpUserFormData, setSignUpUserFormData] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    password: "",
  });
  const [signUpErrorFlag, setSignUpErrorFlag] = useState(false);
  const errorMessage = useRef(null);
  const navigate = useNavigate();
  const handleFirstNameInputChange = (event) => {
    setSignUpUserFormData({
      ...signUpUserFormData,
      firstName: event.target.value,
    });
  };
  const handleLastNameInputChange = (event) => {
    setSignUpUserFormData({
      ...signUpUserFormData,
      lastName: event.target.value,
    });
  };
  const handleUserNameInputChange = (event) => {
    setSignUpUserFormData({
      ...signUpUserFormData,
      userName: event.target.value,
    });
  };
  const handlePasswordInputChange = (event) => {
    setSignUpUserFormData({
      ...signUpUserFormData,
      password: event.target.value,
    });
  };
  const handleSignUpSubmit = (event) => {
    event.preventDefault();
    fetch("http://localhost:5000/api/user/auth/sign-up/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(signUpUserFormData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server error has occured.");
        }
        return response.json();
      })
      .then((response) => {
        if ("errorMessage" in response) {
          errorMessage.current = response.errorMessage;
          setSignUpErrorFlag(true);
        } else {
          setSignUpUserFormData({
            firstName: "",
            lastName: "",
            userName: "",
            password: "",
          });
          navigate("/");
        }
      })
      .catch(() => {
        errorMessage.current = "Server error has occured.";
        setSignUpErrorFlag(true);
      });
  };
  return (
    <div>
      <div className="to-home-container">
        <Link to={"/"}>
          <button className="to-home-button">To main page</button>
        </Link>
      </div>
      <div className="sign-up-header">Sign up</div>
      <div>
        <form onSubmit={handleSignUpSubmit}>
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
              required
              onChange={handleFirstNameInputChange}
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
              required
              onChange={handleLastNameInputChange}
            />
          </div>
          <div className="form-row">
            <label htmlFor="userName">Username:</label>
            <input
              type="email"
              id="userName"
              name="userName"
              placeholder="jdoe@mail.com"
              required
              onChange={handleUserNameInputChange}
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
              required
              onChange={handlePasswordInputChange}
            />
          </div>
          <div className="form-row">
            <button>Sign Up</button>
          </div>
        </form>
      </div>
      <div className="error">{signUpErrorFlag && errorMessage.current}</div>
    </div>
  );
}

export default SignUp;
