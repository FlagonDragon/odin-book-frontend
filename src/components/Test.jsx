
import { useState } from "react";
import placeholder from "../assets/placeholderImg.png";

async function fetchImage(url) {

  try {

  const response = await fetch(url);

  // response.url instead of response.json() for imgs
  let imgSrc = response.url;

  return imgSrc;

  } catch (error) {

    console.log(error);

  }

};

function Test() {
  const [imgSrc, setImgSrc] = useState(null);

  return(
  <div className="chatContainer">

    <div className="messagesContainer">

      <div 
        className="testDiv"
        // style={{backgroundImage: `url("${imgSrc ? imgSrc : placeholder}")`}} 
      >
        <img src={imgSrc ? imgSrc : placeholder}></img>
      </div>

      <button
        onClick={async () => {
          console.log('clickin start');
          let imageSource = await fetchImage("https://blocks.astratic.com/img/general-img-landscape.png");
          setImgSrc(imageSource);
          console.log('clickin done done');
        }}
      >THE BUTTON</button>

    </div>
    
  </div>
  )

}

export default Test;