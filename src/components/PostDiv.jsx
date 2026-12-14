import { useState, useEffect } from "react";

async function likePost(postId, likesNum, status) {

  let username = localStorage.getItem('user');

  console.log(likesNum);

  let action;
  if (status == 'Like') {
    action = 'add';
    likesNum++;
  } else {
    action = 'remove';
    likesNum--;
  }

  console.log(postId);
  console.log(username);  
  console.log(likesNum);
  console.log(action);
  
  

  try {

  const response = await fetch("http://localhost:3000/like-post", {
    method: "POST",
    body: JSON.stringify({ postId: postId, username: username, likesNum: likesNum, action: action }),
    headers: {
      'Content-type': 'application/json', 
    //   'authorization': 'Bearer '+localStorage.getItem('token')
    },
  });

  let data = await response.json();

  console.log(data);

//   handleClick();

  } catch (error) {

    console.log(error);

  }

}

function PostDiv({ post }) {
    const [status, setStatus] = useState(null);
    const [likes, setLikes] = useState(post.likes);

    useEffect(() => {
      
      function checkStatus() {
  
        let likedStatus = post.likedBy.find(findFunc)
  
        function findFunc(value) {
          return value.username == localStorage.getItem('user');
        }
  
        if (likedStatus == undefined) {
          setStatus('Like');
        } else {
          setStatus('Liked');
        }
  
      }
  
      checkStatus();
  
    }, [post.likedBy])

    return(

    <div className="postContainer"> 

        <h3>{post.title}</h3>

        <div>{post.content}</div>

        <div>Likes: {likes}</div>

        <button 
          onClick={async () => {

            await likePost(post.id, post.likes, status);

            if (status == 'Like') {
              setStatus('Liked');
              setLikes(likes+1);
            } else {
              setStatus('Like');
              setLikes(likes-1);
            }

          }}
        >
          {status}
        </button>
        
        <div>By {post.authorName}</div>
        
    </div>

    )

}

export default PostDiv;