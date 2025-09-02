import "../styles/signIn.css";

function SignIn() {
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
            />
          </div>
          <div className="form-row">
            <label htmlFor="password">Password:</label>
            <input type="password" name="password" id="password" required />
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
