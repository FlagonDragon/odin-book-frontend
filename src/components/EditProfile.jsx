import { useState } from "react";
import { useLocation, useNavigate } from "react-router";

async function updateProfile(status, myfile) {

  let localUsername = localStorage.getItem('user');

  console.log(localUsername);  
  console.log(status);  
  console.log(myfile);   

  try {

  if (myfile.name) {
    // if no file uploaded file will be empty but not undefined, so we look up name to check if file exists

    const formData = new FormData();

    formData.append( 'username', localUsername );
    formData.append( 'status', status );
    formData.append( 'picture', true );
    formData.append( 'myfile', myfile );

    console.log(formData);

    const response = await fetch("https://odin-book-f09i.onrender.com/edit-profile", {
      method: "POST",
      body: formData,
      headers: {
      'authorization': 'Bearer '+localStorage.getItem('token')
      },
    });

    let data = await response.json();

    console.log(data);

    return;

  } else {

    const response = await fetch("https://odin-book-f09i.onrender.com/edit-profile", {
      method: "POST",
      body: JSON.stringify({ username: localUsername, status: status }),
      headers: {
      'Content-type': 'application/json', 
      'authorization': 'Bearer '+localStorage.getItem('token')
      },
    });

    let data = await response.json();

    console.log(data);

    return;

  }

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

        <form
          className="editForm"
          onSubmit={async e => {
            e.preventDefault();
            const elements = new FormData(e.currentTarget)
            const status = (elements.get("status") || '')
            const myfile = elements.get("myfile")
            await updateProfile(status, myfile);
            navigate(`/users/${user.username}`, {state: { username: user.username } } )
          }}
        >
        
          <div>
            <label>Status: {" "}</label>
              <textarea 
                id="status"
                name="status"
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
            type="submit"
          >Update Profile</button></div>

        </form>

      </div>
      
    </div>

    )
  }
}

export default EditProfile;