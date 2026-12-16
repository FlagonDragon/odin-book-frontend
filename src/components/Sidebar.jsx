import { Link } from "react-router";

function Sidebar() {

  let localUsername = localStorage.getItem('user');  

  return(

  <div className="sidebarContainer"> 

    <div className="topDiv"><Link to={`/users/${localUsername}`} state={{ username: localUsername}}>{localUsername}</Link></div>
    <div><Link to="/posts">Posts</Link></div>
    <div><Link to="/new-post">Create Post</Link></div>
    <div><Link to="/users">Users</Link></div>
    <div><Link to="/requests">Requests</Link></div>
    <div><Link to="/log-in">Log In</Link></div>
      
  </div>

  )

}

export default Sidebar;