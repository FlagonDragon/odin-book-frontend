import { useState } from "react";
import { useNavigate } from "react-router";

let localUser = localStorage.getItem('user');

async function createGroupChatAPI(groupName, username1, username2, username3, username4, username5, username6) {

    console.log({ groupName, localUser, username1: username1, username2: username2, username3: username3, username4: username4, username5: username5, username6: username6 });

    let usernamesArr = [];

    let allValues = [localUser, username1, username2, username3, username4, username5, username6];

    allValues.forEach(value => {
        if (value) usernamesArr.push(value);
    });

    console.log(usernamesArr);
    console.log(typeof usernamesArr);
    
    try {

        const response = await fetch("https://messaging-app-f3bk.onrender.com/chat", {
            method: "POST",
            body: JSON.stringify({ group: true, usernames: usernamesArr, title: groupName }),
            headers: {
            'Content-type': 'application/json', 
            // 'authorization': 'Bearer '+localStorage.getItem('token')
            },
        });

        let chat = await response.json();

        console.log(chat);

    } catch (error) {

        console.log(error);

    }
    
};

function SignUp() {
    const [groupName, setGroupName] = useState("");
    const [username1, setUsername1] = useState("");
    const [username2, setUsername2] = useState("");
    const [username3, setUsername3] = useState("");
    const [username4, setUsername4] = useState("");
    const [username5, setUsername5] = useState("");
    const [username6, setUsername6] = useState("");

    const navigate = useNavigate();

    return(

    <form className="createGroupContainer" onSubmit={e => e.preventDefault()}>

        <h1>Add a group name and up to 6 users</h1>

            <label>
                Group Name: {' '}
                <input
                type="text"
                required={true}
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}/>
            </label>

            <label>
                Username 1: {' '}
                <input
                type="text"
                required={true}
                value={username1}
                onChange={(e) => setUsername1(e.target.value)}/>
            </label>

            <label>
                Username 2: {' '}
                <input
                type="text"
                required={true}
                value={username2}
                onChange={(e) => setUsername2(e.target.value)}/>
            </label>

            <label>
                Username 3: {' '}
                <input
                type="text"
                value={username3}
                onChange={(e) => setUsername3(e.target.value)}/>
            </label>

            <label>
                Username 4: {' '}
                <input
                type="text"
                value={username4}
                onChange={(e) => setUsername4(e.target.value)}/>
            </label>

            <label>
                Username 5: {' '}
                <input
                type="text"
                value={username5}
                onChange={(e) => setUsername5(e.target.value)}/>
            </label>

            <label>
                Username 6: {' '}
                <input
                type="text"
                value={username6}
                onChange={(e) => setUsername6(e.target.value)}/>
            </label>
        
            <button 
                type='submit'
                onClick={async () => {
                    await createGroupChatAPI(groupName, username1, username2, username3, username4, username5, username6);
                    navigate(`/chats`);
                }}  
            >
                Create Group
            </button>

    </form>

    )

}

export default SignUp;