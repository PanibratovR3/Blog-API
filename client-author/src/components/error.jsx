import { Link } from "react-router-dom";

function ErrorComponent() {
  return (
    <div className="error">
      You're not supposed to be here. Let's come <Link to={"/"}>back.</Link>
    </div>
  );
}

export default ErrorComponent;
