import { useState } from "react";

async function postPost(title, content) {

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

  } catch (error) {

    console.log(error);

  }

}

function NewPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  return(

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
                postPost(title, content);
                setTitle("");
                setContent("");
            }}
        >Submit</button>
      
  </div>

  )

}

export default NewPost;