import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import PostDiv from "./PostDiv";
import CommentDiv from "./CommentDiv";
import NewComment from "./NewComment";
import Sidebar from "./Sidebar";

async function fetchComments(postId) {

  try {

  const response = await fetch(`https://odin-book-f09i.onrender.com/posts/${postId}`)

  let postData = await response.json();

  return postData.comments;

  } catch (error) {

    console.log(error);

  }

};

function Post() {
  const [comments, setComments] = useState(null);
  const [remount, setRemount] = useState(false);

  const post = useLocation().state.post;

  useEffect(() => {
      
    async function fetchCommentsWrapper() {

      try {        

        const data = await fetchComments(post.id);
        console.log(data);
        setComments([]);
        setComments(data);        
        
      } catch (error) {
        console.error(error);
      }

    }

    fetchCommentsWrapper();
      
  }, [post.id, remount])
  
  return(
  <div className="outerContainer">
    
    <Sidebar></Sidebar>

    <div className="postsContainer">

      <h1> Post </h1>

      <PostDiv post={post}></PostDiv>

      <h2> Comments {comments ? `(${comments.length})` : ''}</h2>

      <NewComment postId={post.id} handleClick={() => setRemount(!remount)}></NewComment> 

      {/* {console.log(comments)} */}

      {comments && comments.map(comment => {

        return (
        <CommentDiv key={comment.id} comment={comment}></CommentDiv>
        )

      })}
      
    </div>

  </div>
  )

}

export default Post;