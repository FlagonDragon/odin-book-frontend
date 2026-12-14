async function handleRequest(requesterName, action, remountFunc) {

  let username = localStorage.getItem('user');

  console.log(username);  
  console.log(requesterName);  
  console.log(action);  

  try {

  if (action == 'add') {
    // if request is accepted, add requester as a follower

    const followResponse = await fetch("http://localhost:3000/follow", {
      method: "POST",
      body: JSON.stringify({ username: username, followerName: requesterName, action: 'add' }),
      headers: {
        'Content-type': 'application/json', 
      //   'authorization': 'Bearer '+localStorage.getItem('token')
      },
    });

    let followData = await followResponse.json();

    console.log(followData);

  }

  // whether accepted or dismissed, requester is removed from requesters
  const response = await fetch("http://localhost:3000/request", {
    method: "POST",
    body: JSON.stringify({ username: username, requesterName: requesterName, action: 'remove' }),
    headers: {
      'Content-type': 'application/json', 
    //   'authorization': 'Bearer '+localStorage.getItem('token')
    },
  });

  let data = await response.json();

  console.log(data);

  remountFunc();

  } catch (error) {

    console.log(error);

  }

}

function RequestDiv({ user, remountFunc }) {

  // useEffect(() => {
    
  //   function checkStatus() {

  //     let followStatus = user.followers.find(findFunc)

  //     function findFunc(value) {
  //       return value.username == localStorage.getItem('user');
  //     }

  //     if (followStatus == undefined) {
  //       setStatus('Follow');
  //     } else {
  //       setStatus('Following');
  //     }

  //   }

  //   checkStatus();

  // }, [user.followers])
  

  return(

  <div className="userContainer">

    <button 
      className="requestBtn"
      onClick={async () => {

        await handleRequest(user.username, 'add', remountFunc);
        
      }}
    >
      Accept
    </button>

    <button 
      className="requestBtn"
      onClick={async () => {

        await handleRequest(user.username, 'remove', remountFunc);
        
      }}
    >
      Dismiss
    </button>

    <div className="usernameContainer"> 

      <h3>{user.username}</h3>
        
    </div>

  </div>

  )

}

export default RequestDiv;