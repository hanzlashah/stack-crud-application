
import React, { useEffect, useState } from "react";
import "./update.css"
import { Link , useNavigate ,useParams} from "react-router";
import axios from "axios"
import toast, { Toaster } from 'react-hot-toast';
function Update() {
    const {id} = useParams()
 console.log(id)
  const users={
    name:"",
    email:"",
    addres:""
  }
  const[user,setUser]=useState(users)
  const usevigate=useNavigate()

  const inputHandler =(e) =>{
    const {name,value}=e.target
    console.log(name, value)
    setUser({...user, [name]:value})
  }

useEffect(()=>{
    axios.get(`http://localhost:4000/api/user/${id}`)
    .then((response)=>{
        console.log(response.data)
        setUser(response.data)
    })
},[id])
  const submitForm = async (e)=>{
    e.preventDefault()
    await axios.put(`http://localhost:4000/api/user/${id}`,user)
    .then((response)=>{
      console.log("User created successfully" ,response)
       toast.success(response?.data.message , {position:'top-right'})
      usevigate("/")
    }).catch((error)=>{
      console.log(error)
    })
  }



  return (
     // name email addres  
    <div className="addUser">
      <Link to='/' type="button" className="btn btn-secondary">
        <i className="fa-solid fa-backward"></i>
        Back</Link>
      <h3>Update User</h3>
      <form action="" className="addUserForm" onSubmit={submitForm}>
        <div className="inputGroup">
          <label htmlFor="name">Name :</label>
          <input
            type="text"
            id="name"
            onChange={inputHandler}
            name="name"
            value={user.name}
            autoComplete="off"
            placeholder="Enter Your Name"
          />
        </div>
        <div className="inputGroup">
          <label htmlFor="email">Email :</label>
          <input
            type="text"
            id="email"
             onChange={inputHandler}
            name="email"
            value={user.email}
            autoComplete="off"
            placeholder="Enter Your Email"
          />
        </div>
        <div className="inputGroup">
          <label htmlFor="address">Address :</label>
          <input
            type="text"
            id="addres"
             onChange={inputHandler}
            name="addres"
            value={user.addres}
            autoComplete="off"
            placeholder="Enter Your Address"
          />
        </div>

                <div className="inputGroup">
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
</div>
      </form>
    </div>
  );
}


export default Update