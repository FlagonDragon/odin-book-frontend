async function followUser(username) {

  let followerName = localStorage.getItem('user');

  console.log(username);  
  console.log(followerName);  

  try {

  const response = await fetch("http://localhost:3000/follow", {
    method: "POST",
    body: JSON.stringify({ username: username, followerName: followerName }),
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

function UserDiv({ user }) {

    return(

    <div className="userContainer">

        <button 
            className="followBtn"
            onClick={() => {
                followUser(user.username);
            }}
        >
            Follow
        </button>

        <div className="usernameContainer"> 

            <h3>{user.username}</h3>
            
        </div>

    </div>

    )

}

export default UserDiv;