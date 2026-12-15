import { useState } from "react";
import { useNavigate } from "react-router";
import Sidebar from "./Sidebar";

async function postPost(title, content, navigate) {

  let authorName = localStorage.getItem('user');

  console.log(title);  
  console.log(content);  
  console.log(authorName);  

  try {

  const response = await fetch("http://localhost:3000/create-post", {
    method: "POST",
    body: JSON.stringify({ title: title, content: content, authorName: authorName }),
    headers: {'Content-type': 'application/json'},
  });

  let data = await response.json();

  console.log(data);

  navigate(`/posts`);

  } catch (error) {

    console.log(error);

  }

}

function NewPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const navigate = useNavigate();

  return(
  <div className="outerContainer">

    <Sidebar></Sidebar>

    <div className="newPostContainer"> 

      <h1>Create new post: </h1>

      <label>Title: {" "}
        <input 
          name="title" 
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>

      <label>Content: {" "}</label>
      <textarea 
        name="content" 
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        type='submit'
        onClick={() => {
          postPost(title, content, navigate);
          setTitle("");
          setContent("");
        }}
      >Submit</button>
        
    </div>

  </div>
  )

}

export default NewPost;