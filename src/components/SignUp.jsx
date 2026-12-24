import { useState } from "react";
import { useNavigate } from "react-router";

async function fetchToken(username, password, navigate) {


    console.log({username: username, password: password});
    
    const response = await fetch("https://odin-book-f09i.onrender.com/sign-up", {
        method: "POST",
        body: JSON.stringify({ username: username, password: password }),
        headers: {'Content-type': 'application/json'},
    });

    let data = await response.json();

    console.log(data);

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', data.username);
    console.log(localStorage);

    console.log('Bearer '+localStorage.getItem('token'));

    const followSelf = await fetch("https://odin-book-f09i.onrender.com/follow", {
      method: "POST",
      body: JSON.stringify({ username: localStorage.getItem('user'), followerName: localStorage.getItem('user'), action: 'add' }),
      headers: {
        'Content-type': 'application/json', 
        'authorization': 'Bearer '+localStorage.getItem('token')
      },
    });

    let followData = await followSelf.json();

    console.log(followData);

    navigate(`/log-in`);
    
};

function SignUp() {
    const [usernameValue, setUsernameValue] = useState("");
    const [passwordValue, setpasswordValue] = useState("");

    const navigate = useNavigate();

    return(

    <div className="formContainer">

        <label>
            Username: {' '}
            <input
            type="text"
            value={usernameValue}
            onChange={(e) => setUsernameValue(e.target.value)}/>
        </label>

        <label>
            Password: {' '}
            <input
            type="password"
            value={passwordValue}
            onChange={(e) => setpasswordValue(e.target.value)}/>
        </label>
    
        <button 
            type='submit'
            onClick={() => fetchToken(usernameValue, passwordValue, navigate)}
            >Sign Up
        </button>

    </div>

    )

}

export default SignUp;