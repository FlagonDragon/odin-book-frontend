import { useState, useEffect } from "react";
// import { useNavigate } from "react-router";
import UserDiv from "./UserDiv";
import Sidebar from "./Sidebar";

async function fetchUsers() {

    try {

    const response = await fetch(`http://localhost:3000/users`)

    let usersData = await response.json();

    return usersData;

    } catch (error) {

      console.log(error);

    }

};

function Users() {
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
  <div className="outerContainer">

    <Sidebar></Sidebar>

    <div className="usersContainer">

      <h1> Users </h1>

      {users && users.map(user => {

        

        if (user.username != localStorage.getItem('user')) return (
        
          <div 
            key={user.id} 
            // onClick={() => {handleClick(user.username, user)}}
          >

            <UserDiv user={user}></UserDiv>


          </div>

        )

      })}

    </div>

  </div>
  )
    
}

export default Users;