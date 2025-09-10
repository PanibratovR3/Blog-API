import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home.jsx";
import SignUp from "./components/signUp.jsx";
import SignIn from "./components/signIn.jsx";
import CreatePost from "./components/createPost.jsx";
import UpdatePost from "./components/updatePost.jsx";
// import { useEffect } from "react";
// import { useRef } from "react";
// import { useState } from "react";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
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
      path: "/create-post",
      element: <CreatePost />,
    },
    {
      path: "/posts/edit-mode/:id",
      element: <UpdatePost />,
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
