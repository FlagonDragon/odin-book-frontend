import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import Preview from "./Preview";
import Header from "./Header";

async function fetchLocalUser() {

  try {

  const response = await fetch(`https://messaging-app-f3bk.onrender.com/user/${localStorage.getItem('user')}`);

  let userData = await response.json();

  return userData;

  } catch (error) {

    console.log(error);

  }

};

async function fetchChats() {

  try {

  console.log('Bearer '+localStorage.getItem('token'));
  
  const response = await fetch(`https://messaging-app-f3bk.onrender.com/user-chats/${localStorage.getItem('id')}`, {
    headers: {
      'authorization': 'Bearer '+localStorage.getItem('token')
    },
  });

  let chatsData = await response.json();
  
  return chatsData;

  } catch (error) {

    console.log(error);

  }

};

function checkOnline(chat, otherUser) {

  // find last otherUser message to check if recent activity

  if (chat.messages.length > 0) {

    // in .find method first result is returned, so we reverse array to get latest message

    let reversedMessages = [...chat.messages]
    reversedMessages = reversedMessages.reverse();

    function checkLast(message) {
      // first element for which condition below is true will be returned
      return message.username == otherUser.username;
    }

    let lastOtherMsg = reversedMessages.find(checkLast);

    if (lastOtherMsg) {

      // we take timestamp and parse it so that it is comparable with JS new Date
      let lastMsgTime = lastOtherMsg.timestamp;
      let lastTimeParsed = Date.parse(lastMsgTime);
      
      let currentTime = new Date();

      //check difference for milliseconds and divide to get seconds
      let timeDiff = (currentTime - lastTimeParsed) / 1000;
      
      // console.log(timeDiff);

      // if message was less than 10 minutes ago, online is true
      if (timeDiff < 600) {
        return true;
      }

    }

    return false;

  }

  return false;

}

function Chats() {
  const [chats, setChats] = useState(null);
  const [localUser, setLocalUser] = useState(null);
  const [remount, setRemount] = useState(false);

  const navigate = useNavigate();

  const handleClick = (chatId , state) => {
    navigate(`/chats/${chatId}`, { state });
  }
  
  function findOtherUser(arr, group) {

    if (group) {

      let otherUsers = [];

      arr.forEach(user => {

        if (user.id != localStorage.getItem('id')) {
          otherUsers.push(user);
        }

      });
      
      return otherUsers;

    } else {

      var otherUser;

      arr.forEach(user => {

        if (user.id != localStorage.getItem('id')) {
          otherUser = user;
          return;
        }

      });
      
      return otherUser;

    }

  }

  useEffect(() => {
  
    async function setUpWrapper() {

      try {        

        const chatData = await fetchChats();
        const userData = await fetchLocalUser();
        
        setChats(chatData);
        setLocalUser(userData);

        
      } catch (error) {
        console.error(error);
      }

    }

    setUpWrapper();
  
  }, [remount])

  console.log(chats);
  console.log(localUser);
 
  return(
  <>

    {/* wait for localUser to load otherwise we will miss online status in Header */}
    {localUser && <Header route='chats' user={localUser} remountFunc={() => setRemount(!remount)}></Header>}

    <div className="chatsContainer">

    {chats && chats.map(chat => {

      if (chat.group) {

        let otherUsers = findOtherUser(chat.users, true);
        
        let lastMsg;

        // find last message for preview
        if (chat.messages.length > 0) {
          lastMsg = chat.messages[chat.messages.length-1];
        }
        
        return (
        
          <div 
            key={chat.id} 
            onClick={() => {handleClick(chat.id, {chat: chat, otherUser: otherUsers})}}
          >

            <Preview chat={chat} lastMsg={lastMsg} ></Preview>

          </div>

        )

      } else {

        let otherUser = findOtherUser(chat.users);
        
        let online = checkOnline(chat, otherUser);

        let lastMsg;

        // find last message for preview
        if (chat.messages.length > 0) {
          lastMsg = chat.messages[chat.messages.length-1];
        }
        
        return (
        
          <div 
            key={chat.id} 
            onClick={() => {handleClick(chat.id, {chat: chat, otherUser: otherUser, online: online})}}
          >

            <Preview otherUser={otherUser} lastMsg={lastMsg} online={online}></Preview>

          </div>

        )

      }

    })}

    </div>

  </>
  )
    
}

export default Chats;