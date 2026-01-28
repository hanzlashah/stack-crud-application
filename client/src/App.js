import logo from './logo.svg';
import './App.css';
import User from './getuser/User';
import AddUser from "./adduser/AddUser.jsx"
import { createBrowserRouter, RouterProvider } from 'react-router';
import Update from "./updateuser/Update.jsx"
function App() {
  const route=createBrowserRouter([
   {
     path:"/",
    element:<User/>
   },
   {
     path:"/add",
    element:<AddUser/>
   },
   {
     path:"/update/:id",
    element:<Update/>
   }
  ])
  return (
    <div className="App">
      {/* <User /> */}
      <RouterProvider router={route}></RouterProvider>
    </div>
  );
}

export default App;
