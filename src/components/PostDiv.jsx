import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

async function fetchPicture(url) {

  try {

  const response = await fetch(url);

  // response.url instead of response.json() for imgs
  let picSrc = response.url;
  
  return picSrc;

  } catch (error) {

    console.log(error);

  }

};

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

  const response = await fetch("https://odin-book-f09i.onrender.com/like-post", {
    method: "POST",
    body: JSON.stringify({ postId: postId, username: username, likesNum: likesNum, action: action }),
    headers: {
      'Content-type': 'application/json', 
      'authorization': 'Bearer '+localStorage.getItem('token')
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
    const [picSrc, setPicSrc] = useState(null);
    
    const navigate = useNavigate();
  
    useEffect(() => {
      
      async function setUpPost() {

        // check if local user is among users that liked post
        let likedStatus = post.likedBy.find(findFunc)
  
        function findFunc(value) {
          return value.username == localStorage.getItem('user');
        }
  
        if (likedStatus == undefined) {
          setStatus('Like');
        } else {
          setStatus('Liked');
        }

        // fetch post picture if applicable
        if (post.picture) {

          let picture = await fetchPicture(post.picture);

          setPicSrc(picture);

        }
  
      }
  
      setUpPost();
  
    }, [post.likedBy, post.picture])

    return(

    <div className="postContainer"> 

      <div 
        className="postTop"
        onClick={() => navigate(`/users/${post.username}`, {state: { username: post.authorName } } )}
      >

        <div className="postAuthor">{post.authorName}</div>

      </div>

        <div 
          className="postMid"
          onClick={() => navigate(`/posts/${post.id}`, {state: { post: post } } )}
        >

        <h3>{post.title}</h3>

        <div>{post.content}</div>

        {picSrc ? <img src={picSrc} className="postPic"/>: ''}

      </div>

      <div className="postBot">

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

        <div>Comments: {post.comments.length}</div>

        <button
          onClick={() => navigate(`/posts/${post.id}`, {state: { post: post } } )}
        >
          Comment
        </button>

        <div>{post.timestamp.slice(0, -5)}</div>

      </div>
              
    </div>

    )

}

export default PostDiv;