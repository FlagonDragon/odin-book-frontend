import { useState } from "react";
import { useNavigate, Link } from "react-router";
import '../styles/styles.css';

async function fetchToken(username, password, navigate) {

    console.log({username: username, password: password});
    
    const response = await fetch("https://messaging-app-f3bk.onrender.com/log-in", {
        method: "POST",
        body: JSON.stringify({ username: username, password: password }),
        headers: {'Content-type': 'application/json'},
    });

    let data = await response.json();

    console.log(data);

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', data.username);
    localStorage.setItem('id', data.id);
    console.log(localStorage);

    console.log('Bearer '+localStorage.getItem('token'));

    navigate(`/chats`);
    
};

function LogIn() {
    const [usernameValue, setUsernameValue] = useState("");
    const [passwordValue, setpasswordValue] = useState("");

    const navigate = useNavigate();

    return(
    <>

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
                >Log In
        </button>

    </div>

    <div className="signUpLink">
        <Link to="/sign-up">Sign Up</Link>
    </div>


    </>
    )

}

export default LogIn;