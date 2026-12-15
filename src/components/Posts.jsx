import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import PostDiv from "./PostDiv";
import Sidebar from "./Sidebar";


async function fetchPosts() {

    try {

    const response = await fetch(`http://localhost:3000/posts`)

    let postsData = await response.json();

    // console.log(postsData);
    // console.log(response.headers);
    // console.log(response.headers.map);
    // console.log(...response.headers);

    return postsData;

    } catch (error) {

      console.log(error);

    }

};

async function fetchFollowed() {

  const username = localStorage.getItem('user');
  console.log(username);
  
  try {

    const response = await fetch(`http://localhost:3000/users/${username}`);

    let userData = await response.json();

    return userData.following;

  } catch (error) {

    console.log(error);

  }

};

function Posts() {
  const [posts, setPosts] = useState(null);

  const navigate = useNavigate();

  const handleClick = (postId , state) => {
    navigate(`/posts/${postId}`, { state });
  }

  useEffect(() => {
  
    async function fetchPostsWrapper() {

      try {        

        const postsData = await fetchPosts();
        console.log(postsData);

        const followedUsers = await fetchFollowed();
        console.log(followedUsers);

        let followedPosts = [];

        postsData.forEach(post => {

          //check if author of post is in followed users array
          function findFunc(value) {
            return value.username == post.authorName;
          }

          let followedCheck = followedUsers.find(findFunc);

          //if true, push into followed posts
          if (followedCheck) {
            followedPosts.push(post);
          }
          
        });

        setPosts(followedPosts);
        
      } catch (error) {
        console.error(error);
      }

    }

    fetchPostsWrapper();
  
  }, [])

  console.log('pre');
  console.log(posts);
  // console.log(Array.isArray(posts));
  console.log('post');

  // let myArr = [{id: 1, title: 'title1', content: 'content1'}, {id: 2, title: 'title2', content: 'content2'}]

  return(
  <div className="outerContainer">

    <Sidebar></Sidebar>

    <div className="postsContainer">

      <h1> Posts </h1>

      {posts && posts.map(post => {

        return (
        
          <div 
            key={post.id} 
            onClick={() => {handleClick(post.id, post)}}
          >

            <PostDiv post={post}></PostDiv>

          </div>

        )

      })}

    </div>

  </div>
  )
  
}

export default Posts;