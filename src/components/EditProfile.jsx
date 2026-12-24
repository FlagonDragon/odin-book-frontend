import { useState } from "react";
import { useLocation, useNavigate } from "react-router";

async function updateProfile(status) {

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

function EditProfile() {
  const user = useLocation().state.user;
  const [status, setStatus] = useState(user.status);

  const navigate = useNavigate();
  
  if (user) {

    return(

    <div className="editContainer">

      <div className="editGrid">

        <div 
          className="usernameDiv"
          onClick={() => navigate(`/users/${user.username}`, {state: { username: user.username } } )}
        >
          <h1>{user.username}</h1>
        </div>

        <div className="editDiv">
        
          <div>
            <label>Status: {" "}</label>
              <textarea 
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                {status}
              </textarea>
          </div>

          <div>
            <label>Profile picture: {" "}</label>
            <input
              id="myfile"
              name="myfile" 
              type="file"
            />
          </div>

          <div><button 
            className="editBtn"
            onClick={async () => {
              await updateProfile(status);
              navigate(`/users/${user.username}`, {state: { username: user.username } } )
            }}
          >Update Profile</button></div>

        </div>

      </div>
      
    </div>

    )
  }
}

export default EditProfile;