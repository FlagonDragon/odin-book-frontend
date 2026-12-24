import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

async function followUser(username, status) {

  let localUsername = localStorage.getItem('user');

  let action;
  if (status == 'Follow') {
    action = 'add'
  } else {
    action = 'remove'
  }

  console.log(username);  
  console.log(localUsername);  
  console.log(action);  

  try {

    if (status == 'Follow') {
      //if status follow we send follow request

      const response = await fetch("https://odin-book-f09i.onrender.com/request", {
        method: "POST",
        body: JSON.stringify({ username: username, requesterName: localUsername, action: action }),
        headers: {
          'Content-type': 'application/json', 
          'authorization': 'Bearer '+localStorage.getItem('token')
        },
      });

      let data = await response.json();

      console.log(data);

    }

    if (status == 'Pending') {
      //if status pending we remove the follow request

      const response = await fetch("https://odin-book-f09i.onrender.com/request", {
        method: "POST",
        body: JSON.stringify({ username: username, requesterName: localUsername, action: action }),
        headers: {
          'Content-type': 'application/json', 
          'authorization': 'Bearer '+localStorage.getItem('token')
        },
      });

      let data = await response.json();

      console.log(data);

    }

    if (status == 'Following') {
      //if status pending we unfollow

      const response = await fetch("https://odin-book-f09i.onrender.com/follow", {
        method: "POST",
        body: JSON.stringify({ username: username, followerName: localUsername, action: action }),
        headers: {
          'Content-type': 'application/json', 
          'authorization': 'Bearer '+localStorage.getItem('token')
        },
      });

      let data = await response.json();

      console.log(data);

    }

  } catch (error) {

    console.log(error);

  }

}

function UserDiv({ user }) {
  const [status, setStatus] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    
    function checkStatus() {

      //check if localUser is following user
      let followStatus = user.followers.find(findFunc);

      function findFunc(value) {
        return value.username == localStorage.getItem('user');
      }

      if (followStatus == undefined) {

        //if not following the user, localUser can either send request or be waiting for pending request
        let requestStatus = user.requesters.find(findFunc);
        if (requestStatus == undefined) {
          setStatus('Follow');
        } else {
          setStatus('Pending')
        }

      } else {

        setStatus('Following');

      }

    }

    checkStatus();

  }, [user.followers, user.requesters])
  

  return(

  <div className="userContainer">

    <button 
      className="followBtn"
      onClick={async () => {

        await followUser(user.username, status);

        if (status == 'Follow') {
          setStatus('Pending');
        } else {
          setStatus('Follow');
        } 
        
      }}
    >
      {status}
    </button>

    <div 
      className="usernameContainer"
      onClick={() => navigate(`/users/${user.username}`, {state: { username: user.username } } )}
    > 

      <h3>{user.username}</h3>
        
    </div>

  </div>

  )

}

export default UserDiv;