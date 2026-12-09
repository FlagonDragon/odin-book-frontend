import { useState, useEffect } from "react";
import placeholder from "../assets/placeholder2.png";

async function fetchImage(url) {

  try {

  const response = await fetch(url);

  // response.url instead of response.json() for imgs
  let imgSrc = response.url;
  
  return imgSrc || placeholder;

  } catch (error) {

    console.log(error);

  }

};

function MessageDiv({message, localUser, group}) {
  const [imgSrc, setImgSrc] = useState(null);
  // console.log(message);

  useEffect(() => {
    
    async function fetchImgWrapper() {

      try {  
        
        if (message.image) {

          const imgData = await fetchImage(message.source);
          
          setImgSrc(imgData);

        }

      } catch (error) {
        console.error(error);
      }

    }

    fetchImgWrapper();

  }, [message.source, message.image])
  

  return(

  <div className={localUser ? "message userMessage" : "message otherUserMessage"}> 

    {message.image == true ?
      <>
      {(group && localUser == false) ? <div>{message.username+':'}</div> : <div></div>}
      <div className="imgDiv">
        <img
          src={imgSrc ? imgSrc : placeholder}
          width={imgSrc ? "200px" : "90px"}
        ></img>
      </div>
      <div>{message.timestamp}</div>
      </> 
    :
      <>
      {(group && localUser == false) ? <div>{message.username+':'}</div> : <div></div>}
      <div>{message.content}</div>
      <div>{message.timestamp}</div>
      </>
    }
      
  </div>

  )

}

export default MessageDiv;