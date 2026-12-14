import { useState, useEffect } from "react";

async function followUser(username, status) {

  let followerName = localStorage.getItem('user');

  let action;
  if (status == 'Follow') {
    action = 'add'
  } else {
    action = 'remove'
  }

  console.log(username);  
  console.log(followerName);  
  console.log(action);  

  try {

  const response = await fetch("http://localhost:3000/follow", {
    method: "POST",
    body: JSON.stringify({ username: username, followerName: followerName, action: action }),
    headers: {
      'Content-type': 'application/json', 
    //   'authorization': 'Bearer '+localStorage.getItem('token')
    },
  });

  let data = await response.json();

  console.log(data);

//   handleClick();

  } catch (error) {

    console.log(error);

  }

}

function UserDiv({ user }) {
  const [status, setStatus] = useState(null);

  

  useEffect(() => {
    
    function checkStatus() {

      let followStatus = user.followers.find(findFunc)

      function findFunc(value) {
        return value.username == localStorage.getItem('user');
      }

      if (followStatus == undefined) {
        setStatus('Follow');
      } else {
        setStatus('Following');
      }

    }

    checkStatus();

  }, [user.followers])
  

  return(

  <div className="userContainer">

      <button 
          className="followBtn"
          onClick={async () => {

            await followUser(user.username, status);

            if (status == 'Follow') {
              setStatus('Following');
            } else {
              setStatus('Follow');
            }
            
          }}
      >
          {status}
      </button>

      <div className="usernameContainer"> 

          <h3>{user.username}</h3>
          
      </div>

  </div>

  )

}

export default UserDiv;