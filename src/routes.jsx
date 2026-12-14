// import { redirect } from "react-router";
// import { Children } from "react";
import { Navigate } from "react-router";
// import Home from "./components/Home";
import Post from "./components/Post";
import Posts from "./components/Posts";
import Users from "./components/Users";
import Requests from "./components/Requests";
import SignUp from "./components/SignUp";
import LogIn from "./components/LogIn";
import ErrorPage from "./components/ErrorPage";

const routes = [
  {
    path: "/",
    element: <Navigate to="/posts" replace />,
    errorElement: <ErrorPage />,
  },
  {
    path: "posts",
    element: <Posts />,
    errorElement: <ErrorPage />
  },
  {
    path: "posts/:postId",
    element: <Post />,
    errorElement: <ErrorPage />
  },
  {
    path: "users",
    element: <Users />,
    errorElement: <ErrorPage />
  },
  // {
  //   path: "users/:username",
  //   element: <User />,
  //   errorElement: <ErrorPage />
  // },
  {
    path: "requests",
    element: <Requests />,
    errorElement: <ErrorPage />
  },
  {
    path: "sign-up",
    element: <SignUp />,
    errorElement: <ErrorPage />
  },
  {
    path: "log-in",
    element: <LogIn />,
    errorElement: <ErrorPage />
  }
];

export default routes;