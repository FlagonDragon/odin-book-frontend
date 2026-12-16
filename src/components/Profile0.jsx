import { useState } from "react";
import { useLocation } from "react-router";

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

  console.log('LOCATION STATE IS: ');
  console.log(useLocation().state);

  const [status, setStatus] = useState(user.status);
  
  if (user) {

    if (user.id == localStorage.getItem('id')) {

      return(

      <div className="profileContainer">

        <div className="profileGrid">

          <div className="profName"><h1>{user.username}</h1></div>

          <div className="profStatus">
          <form onSubmit={e => e.preventDefault()}>
          
            <textarea 
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >{status}</textarea>

            <div><button 
              className="profBtn"
              onClick={() => {
                updateStatus(status);
              }}
            >Update Profile</button></div>

          </form>
          </div>

        </div>
        
      </div>

      )

    } else {

      return(

      <div className="profileContainer">

        <div className="profileGrid">

          <div className="profName"><h1>{user.username}</h1></div>
          <div className="profStatus">{user.status}</div>

        </div>
        
      </div>

      )
    }
  }
}

export default Profile;