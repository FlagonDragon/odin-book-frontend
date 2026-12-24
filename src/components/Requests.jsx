import { useState, useEffect } from "react";
import RequestDiv from "./RequestDiv";
import Sidebar from "./Sidebar";

async function fetchUsers() {

  const username = localStorage.getItem('user');
  console.log(username);
  
  try {

    const response = await fetch(`https://odin-book-f09i.onrender.com/users/${username}`)

    let userData = await response.json();

    return userData.requesters;

  } catch (error) {

    console.log(error);

  }

};

function Requests() {
  const [users, setUsers] = useState(null);
  const [remount, setRemount] = useState(false);

  useEffect(() => {
  
    async function fetchUsersWrapper() {

      try {        

        const data = await fetchUsers();
        // console.log(data);
        setUsers(data);
        
      } catch (error) {
        console.error(error);
      }

    }

    fetchUsersWrapper();
  
  }, [remount])

  console.log(users);

  return(
  <div className="outerContainer">

    <Sidebar></Sidebar>

    <div className="usersContainer">

      <h1> Requests </h1>

      {users && users.map(user => {

        return (
        
          <div 
            key={user.id} 
            // onClick={() => {handleClick(user.username, user)}}
          >

            <RequestDiv user={user} remountFunc={() => setRemount(!remount)}></RequestDiv>


          </div>

        )

      })}

    </div>

  </div>
  )
    
}

export default Requests;