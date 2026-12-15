import { Link } from "react-router";

function Sidebar() {

  return(

  <div className="sidebarContainer"> 

    <Link to="/posts">Posts</Link>
    <Link to="/new-post">Create Post</Link>
    <Link to="/users">Users</Link>
    <Link to="/requests">Requests</Link>
    <Link to="/log-in">Log In</Link>

      
  </div>

  )

}

export default Sidebar;