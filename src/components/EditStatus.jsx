import { useState } from "react";
import { useLocation, useNavigate } from "react-router";

async function updateStatus(status) {

  let username = localStorage.getItem('user');

  console.log(username);  
  console.log(status);  

  try {

  const response = await fetch("http://localhost:3000/status", {
    method: "POST",
    body: JSON.stringify({ username: username, status: status }),
    headers: {
      'Content-type': 'application/json', 
      // 'authorization': 'Bearer '+localStorage.getItem('token')
    },
  });

  let call = await response.json();

  console.log(call);

  } catch (error) {

    console.log(error);

  }

}

function Profile() {
  const user = useLocation().state.user;
  const [status, setStatus] = useState(user.status);

  const navigate = useNavigate();
  
  if (user) {

    return(

    <div className="editContainer">

      <div className="editGrid">

        <div><h1>{user.username}</h1></div>

        <div className="editDiv">
        
          <textarea 
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >{status}</textarea>

          <div><button 
            className="editBtn"
            onClick={async () => {
              await updateStatus(status);
              navigate(`/users/${user.username}`, {state: { username: user.username } } )
            }}
          >Update Profile</button></div>

        </div>

      </div>
      
    </div>

    )
  }
}

export default Profile;