import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import PostDiv from "./PostDiv";
import Sidebar from "./Sidebar";
import defaultPicture from "../assets/defaultPicture.jpg"

async function fetchUser(username) {

  try {

  const response = await fetch(`https://odin-book-f09i.onrender.com/users/${username}`)

  let userData = await response.json();

  return userData;

  } catch (error) {

    console.log(error);

  }

};

async function fetchPicture(url) {

  try {

  const response = await fetch(url);

  // response.url instead of response.json() for imgs
  let picSrc = response.url;
  
  return picSrc;

  } catch (error) {

    console.log(error);

  }

};

function Profile() {
  const [user, setUser] = useState(null);
  const [picSrc, setPicSrc] = useState(null);

  console.log(useLocation().state);

  const username = useLocation().state.username;
  console.log('username: ', username);
  
  const navigate = useNavigate();

  useEffect(() => {
  
    async function fetchUserWrapper() {

      try {        

        const userData = await fetchUser(username);

        console.log(userData);
        console.log(userData.posts);

        setUser(userData);

        if (userData.picture) {

          let picture = await fetchPicture(userData.picture);

          setPicSrc(picture);

        }
        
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
            onClick={() => navigate(`/edit-profile`, { state: { user: user } } )}
          >
            Edit Profile
          </button></div>
          
          : ''}

        </div>

        <div className="header3">
          
          <img 
            className="profilePic"
            src={picSrc || defaultPicture}
          ></img>

        </div>

      </div> 

      {user && user.posts.map(post => {

        return (
        
          <div key={post.id}>

            <PostDiv post={post}></PostDiv>

          </div>

        )

      })}

    </div>

  </div>
  )
  
}

export default Profile;