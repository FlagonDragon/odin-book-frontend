import { useState } from "react";
import { useNavigate } from "react-router";

async function fetchToken(username, password, navigate) {


    console.log({username: username, password: password});
    
    const response = await fetch("https://messaging-app-f3bk.onrender.com/sign-up", {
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