import { useState } from "react";
import { useLocation } from "react-router";
import Header from "./Header";

async function updateStatus(status) {

  let username = localStorage.getItem('user');

  console.log(username);  
  console.log(status);  

  try {

  const response = await fetch("https://messaging-app-f3bk.onrender.com/status", {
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
  const chat = useLocation().state.chat;

  const otherUsers = useLocation().state.otherUsers || false;

  console.log('LOCATION STATE IS: ');
  console.log(useLocation().state);
  

  console.log('OTHERUSERS IS: ');
  console.log(otherUsers);
  

  const [status, setStatus] = useState(user.status);
  
  if (user) {

    if (user.id == localStorage.getItem('id')) {

      return(

      <div className="profileContainer">

        <Header user={user} route='profile' chat={chat}></Header>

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

        <Header user={user} route='profile' chat={chat} otherUsers={otherUsers}></Header>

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