import { useState } from "react";
import { useNavigate } from "react-router";
import Sidebar from "./Sidebar";

async function postPost(title, content, navigate, myfile) {

  let authorName = localStorage.getItem('user');

  console.log(title);  
  console.log(content);  
  console.log(authorName);  
  console.log(myfile);  
  console.log(myfile.name);  

  try {

  if (myfile.name) {
    // if no file uploaded file will be empty but not undefined, so we look up name to check if file exists

    const formData = new FormData();

    
    formData.append( 'title', title );
    formData.append( 'content', content );
    formData.append( 'authorName', authorName );
    formData.append( 'picture', true );
    formData.append( 'myfile', myfile );

    console.log(formData);
    
    // const response = await fetch("http://localhost:3000/picture", {
    //   method: "POST",
    //   body: formData
    // });

    const response = await fetch("http://localhost:3000/create-post", {
      method: "POST",
      body: formData,
    });

    let data = await response.json();

    console.log(data);

    return;

  } else {

    const response = await fetch("http://localhost:3000/create-post", {
      method: "POST",
      body: JSON.stringify({ title: title, content: content, authorName: authorName }),
      headers: {'Content-type': 'application/json'},
    });

    let data = await response.json();

    console.log(data);

    // navigate(`/posts`);

    return;

  }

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

    <form 
      className="newPostContainer"
      onSubmit={e => {
        e.preventDefault();
        const elements = new FormData(e.currentTarget)
        const title = elements.get("title")
        const content = elements.get("content")
        const myfile = elements.get("myfile")
        postPost(title, content, navigate, myfile);
      }}
    > 

      <h1>Create new post: </h1>

      <label>Title: {" "}
        <input 
          id="title"
          name="title" 
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>

      <label>Content: {" "}</label>
      <textarea 
        id="content"
        name="content" 
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <label>Picture (optional): {" "}</label>
      <input
        id="myfile"
        name="myfile" 
        type="file"
      />

      <button
        type='submit'
        // onClick={() => {
        //   postPost(title, content, navigate);
        //   setTitle("");
        //   setContent("");
        // }}
      >Submit</button>
        
    </form>

  </div>
  )

}

export default NewPost;