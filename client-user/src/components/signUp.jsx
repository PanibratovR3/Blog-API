import "../styles/signUp.css";

function SignUp() {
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
              required
            />
          </div>
          <div className="form-row">
            <button>Sign Up</button>
          </div>
          <div className="form-row">
            <label></label>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
