import React, { useEffect, useState } from "react";
import "./user.css"
import axios from "axios";
import { Link } from "react-router";
import toast from "react-hot-toast";
function User() {
const [users, setUsers]=useState([])

useEffect(()=>{
    const fetchData =async () =>{
        try{
         const response=   await axios.get("http://localhost:4000/api/users")
       setUsers(response.data)
        }
        catch(error){
            console.log("Error while fetching data",error)
        }
    }
    fetchData()
},[])
const deleteUser =async (userId) =>{
  await axios.delete(`http://localhost:4000/api/user/${userId}`)
  .then((response)=>{
    setUsers((prevUser) =>prevUser.filter((user)=>user._id !== userId))
    toast.success(response.data.message,{position:'top-right'})
  })
  .catch((error)=>{
    console.log("error",error)
  })
}
    return (
    <div className="userTable">
        <Link to="/add" className="btn btn-primary">Add User  &nbsp;&nbsp;
          <i class="fa-solid fa-user-plus"></i>    </Link>

          {users.length === 0 ? (<div className="noData">
            <h3>No Data to display</h3>
            <p>Please add New User</p>
          </div>):(
           <div className=""> <table className="table table-bordered">
        <thead>
          <tr>
            <th scope="col">S.No.</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Address</th>
            <th scope="col">Actions</th>
          </tr>
          
        </thead>
        <tbody>
          {/* <tr>
            <td>1</td>
            <td>John</td>
            <td>john@gmail.com</td>
            <td>Canda</td>
            <td className="actionButtons">
                <button className="btn btn-info">
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>
                 
                <button className="btn btn-danger">
                        <i class="fa-solid fa-trash"></i>
                </button>
         </td>

         
          </tr> */}
  {
            users.map((user,index)=>{
            return(
                 <tr>
            <td>{index+1}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.addres}</td>
            <td className="actionButtons">
                <Link to={'/update/'+user._id} className="btn btn-info">
                    <i class="fa-solid fa-pen-to-square"></i>
                </Link>
                 
                <button onClick={()=>deleteUser(user._id)} className="btn btn-danger">
                        <i class="fa-solid fa-trash"></i>
                </button>
         </td>

         
          </tr>
            )
            })}

        
        </tbody>
      </table></div>
          )}
    </div>
  );
}

export default User;
