import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import PostDiv from "./PostDiv";
import Sidebar from "./Sidebar";
import defaultPicture from "../assets/defaultPicture.jpg"

async function fetchUser(username) {

  try {

  const response = await fetch(`http://localhost:3000/users/${username}`)

  let userData = await response.json();

  return userData;

  } catch (error) {

    console.log(error);

  }

};

function Profile() {
  const [user, setUser] = useState(null);

  console.log(useLocation().state);

  const username = useLocation().state.username;
  console.log('username: ', username);
  
  const navigate = useNavigate();

  const handleClick = (postId , state) => {
    navigate(`/posts/${postId}`, { state });
  }

  useEffect(() => {
  
    async function fetchUserWrapper() {

      try {        

        const userData = await fetchUser(username);

        console.log(userData);
        console.log(userData.posts);

        setUser(userData);

        
      } catch (error) {
        console.error(error);
      }

    }

    fetchUserWrapper();
  
  }, [username])

  return(
  <div className="outerContainer">

    <Sidebar></Sidebar>

    <div className="profileContainer">

      <div className="profileHeader">

        <div className="header1"><h1>{username}</h1></div> 

        <div className={user && user.username == localStorage.getItem('user') ? "header2 local" : "header2"}>
          
          <div className="statusDiv">{user ? user.status : ''}</div>

          {user && user.username == localStorage.getItem('user')  ? 
          
          <div><button
            onClick={() => navigate(`/edit-status`, { state: { user: user } } )}
          >
            Edit
          </button></div>
          
          : ''}

        </div>

        <div className="header3">
          
          <img 
            className="profilePic"
            src={defaultPicture}
          ></img>

        </div>

      </div> 

      {user && user.posts.map(post => {

        return (
        
          <div 
            key={post.id} 
            onClick={() => {handleClick(post.id, post)}}
          >

            <PostDiv post={post}></PostDiv>

          </div>

        )

      })}

    </div>

  </div>
  )
  
}

export default Profile;