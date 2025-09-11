import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/home";
import SignUp from "./components/signUp";
import SignIn from "./components/signIn";
import Post from "./components/post";
import ErrorComponent from "./components/error";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
      errorElement: <ErrorComponent />,
    },
    {
      path: "/sign-up",
      element: <SignUp />,
    },
    {
      path: "/sign-in",
      element: <SignIn />,
    },
    {
      path: "/posts/:id",
      element: <Post />,
    },
  ]);
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
