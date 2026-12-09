import { useState } from "react";
import { useNavigate } from "react-router";

// "onlineDB" is online boolean from User in prismaDB. Plain "online" is based on recent activity

let localUser = localStorage.getItem('user');

async function createChat(newUser) {

  console.log(localUser);
  console.log(newUser);  

  try {

  const response = await fetch("https://messaging-app-f3bk.onrender.com/chat", {
    method: "POST",
    body: JSON.stringify({ username1: localUser, username2: newUser }),
    headers: {
      'Content-type': 'application/json', 
      // 'authorization': 'Bearer '+localStorage.getItem('token')
    },
  });

  let chat = await response.json();

  console.log(chat);

  return chat;

  } catch (error) {

    console.log(error);

  }

}

async function updateOnline(newOnlineDB) {

  let username = localStorage.getItem('user');

  console.log(username);  
  console.log(newOnlineDB);  

  try {

  const response = await fetch("https://messaging-app-f3bk.onrender.com/online", {
    method: "POST",
    body: JSON.stringify({ username: username, online: newOnlineDB }),
    headers: {
      'Content-type': 'application/json'
    },
  });

  let call = await response.json();

  console.log(call);

  } catch (error) {

    console.log(error);

  }

}

function Header({user, route, chat, online, otherUsers, remountFunc}) {
  const [showInput, setShowInput] = useState(false);
  const [newUser, setNewUser] = useState('');

  console.log(user);

  let currentOnlineDB = undefined;

  if (!chat) {
  
    currentOnlineDB = user.online;

  }
  
  const [onlineDB, setOnlineDB] = useState(currentOnlineDB);
  
  const navigate = useNavigate();

  if (route == 'chats') {

    return(

    <div className="headerContainer chats">
      
      {showInput ?

        <div className="div1" >

          <form onSubmit={e => e.preventDefault()}>

            <label> Add username: {' '}
              <input 
                name="newUser" 
                type="text"
                value={newUser}
                onChange={(e) => setNewUser(e.target.value)}
              />
            </label>

            <button
              type='submit'
              className="createChatBtn"
              onClick={async () => {
                await createChat(newUser);
                setNewUser('');
                setShowInput(false);
                // location.reload();
                remountFunc();
              }}
            >Submit</button>

            <button
              type='submit'
              className="createChatBtn"
              onClick={async () => {
                setShowInput(false);
              }}
            >Back</button>

          </form>

        </div>

      : 

        <div 
          className="div1"
        >

          <button
            onClick={() => setShowInput(true)}
          >Create chat</button>

          <button
            onClick={() => navigate(`/create-group`)}
          >Create group chat</button>

        </div>

      }

      <div className="div2">
        <button
          type='submit'
          onClick={async () => {
            await updateOnline(!onlineDB);
            setOnlineDB(!onlineDB);
          }}
        >{onlineDB ? "Currently Online" : "Currently Offline"}</button>
      </div>

      <div 
        className="div3"
        onClick={() => navigate(`/profile/${user.username}`, { state: {user: user, otherUsers: otherUsers} } )}
      >
        Profile
      </div>
              
    </div>

    )

  } else if (route == 'chat') {

    return(

    <div className="headerContainer chat"> 

      <div 
        className="div1"
        onClick={() => navigate(`/chats`)}
      >
        «
      </div>

      <div className="div2">
        <div className="nameContainer">
          <h1>{user.username}</h1>
          {/* check if user is online either through prisma DB field (user.online)  or by recent activity (online) */}
          <div className={(user.online || online) ? "online true chat" : "online chat"}></div>
        </div>
      </div>

      <div 
        className="div3 regular"
        onClick={() => navigate(`/profile/${user.username}`, { state: {user, chat} } )}
      >
        Profile
      </div>
              
    </div>

    )
    
  } else if (route == 'groupChat') {

    return(

    <div className="headerContainer chat"> 

      <div 
        className="div1"
        onClick={() => navigate(`/chats`)}
      >
        «
      </div>

      <div className="div2">
        <div className="nameContainer">
          <h1>{chat.title}</h1>
          {/* check if user is online either through prisma DB field (user.online)  or by recent activity (online) */}
        </div>
      </div>
      
      <div className="div3 group">
      
        {otherUsers && otherUsers.map(otherUser => {
          
          return(

            <div
              onClick={() => navigate(`/profile/${otherUser.username}`, { state: {user: otherUser, chat: chat, otherUsers: otherUsers} } )}
            >
              {otherUser.username}
            </div>

          )
          
        })}
      
      </div>
              
    </div>

    )
    
  } else if (route == 'profile') {

    return(

    <div className="headerContainer profile"> 

      <div 
        className="div1"
        onClick={() => {

          if (user.id == localStorage.getItem('id')) {
            navigate(`/chats`);
          } else if (otherUsers){
            navigate(`/chats/${chat.id}`, { state: {otherUser: otherUsers, chat} });
          } else {
            navigate(`/chats/${chat.id}`, { state: {otherUser: user, chat} });
          }

        }}
      >
        «
      </div>

      <div className="div2">
        
      </div>
              
    </div>

    )
    
  }

}

export default Header;