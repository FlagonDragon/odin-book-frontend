import { useState, useEffect } from "react";
// import { useNavigate } from "react-router";
import RequestDiv from "./RequestDiv";

async function fetchUsers() {

  const username = localStorage.getItem('user');
  console.log(username);
  
  try {

    const response = await fetch(`http://localhost:3000/users/${username}`)

    let userData = await response.json();

    return userData.requesters;

  } catch (error) {

    console.log(error);

  }

};

function Requests() {
  const [users, setUsers] = useState(null);

  // const navigate = useNavigate();

  // const handleClick = (username , state) => {
  //   navigate(`/users/${username}`, { state });
  // }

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
  
  }, [])

  console.log(users);

  return(
  <>

    <h1> Requests </h1>

    {users && users.map(user => {

      return (
      
        <div 
          key={user.id} 
          // onClick={() => {handleClick(user.username, user)}}
        >

          <RequestDiv user={user}></RequestDiv>


        </div>

      )

    })}

  </>
  )
    
}

export default Requests;