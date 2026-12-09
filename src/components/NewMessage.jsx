import { useState } from "react";
import { useNavigate } from "react-router";

async function postMessage(content, chatId, image, handleClick, navigate) {

  let username = localStorage.getItem('user');

  console.log(content);  
  console.log(username);  
  console.log(chatId);  
  console.log(image);  

  try {

    let response;

    if (image) {

      console.log('posting img');

      response = await fetch("https://messaging-app-f3bk.onrender.com/message", {
        method: "POST",
        body: JSON.stringify({ username: username, chatId: chatId, image: true, source: content}),
        headers: {
          'Content-type': 'application/json', 
          // 'authorization': 'Bearer '+localStorage.getItem('token')
        },
      });
    
    } else {

      console.log('posting msg');

      response = await fetch("https://messaging-app-f3bk.onrender.com/message", {
        method: "POST",
        body: JSON.stringify({ content: content, username: username, chatId: chatId }),
        headers: {
          'Content-type': 'application/json', 
          // 'authorization': 'Bearer '+localStorage.getItem('token')
        },
      });

    }

  let data = await response.json();

  console.log(data);

  handleClick();

  } catch (error) {

    console.log(error);

    navigate(`/log-in`);

  }

}

function NewMessage({ chatId, handleClick }) {
  const [value, setValue] = useState("");

  const navigate = useNavigate();

  return(

    <div className="newMessageContainer"> 

    <form onSubmit={e => e.preventDefault()}>

      <textarea
        className="messageArea"
        name="messageContent"
        maxLength="500"
        placeholder="Write message or fetchable URL"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <div>

        <button
          type='submit'
          onClick={() => {
            postMessage(value, chatId, false, handleClick, navigate)
            setValue("")
          }}
        >Submit Message</button>

        <button
          type='submit'
          onClick={() => {
            postMessage(value, chatId, true, handleClick, navigate)
            setValue("")
          }}
        >Submit Image</button>

      </div>

    </form>

    </div>
      
  )

}

export default NewMessage;