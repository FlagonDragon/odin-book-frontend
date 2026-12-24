import { Navigate } from "react-router";
import Post from "./components/Post";
import Posts from "./components/Posts";
import NewPost from "./components/NewPost";
import Users from "./components/Users";
import Profile from "./components/Profile";
import EditProfile from "./components/EditProfile";
import Requests from "./components/Requests";
import SignUp from "./components/SignUp";
import LogIn from "./components/LogIn";
import ErrorPage from "./components/ErrorPage";

const routes = [
  {
    path: "/",
    element: <Navigate to="/log-in" replace />,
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
    path: "new-post",
    element: <NewPost />,
    errorElement: <ErrorPage />
  },
  {
    path: "users",
    element: <Users />,
    errorElement: <ErrorPage />
  },
  {
    path: "users/:username",
    element: <Profile />,
    errorElement: <ErrorPage />
  },
  {
    path: "edit-profile",
    element: <EditProfile />,
    errorElement: <ErrorPage />
  },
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