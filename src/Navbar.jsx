import React, { useContext } from 'react'
import { NavLink } from 'react-router'
import { authcontext } from './AuthContext'

const Navbar = () => {
  const {isLogin,login,logout }=useContext(authcontext);

  function loginhandle(){
    login();
  }
  function logouthandle(){
    logout();
  }
  return (
    <div className='bg-gray-100'>
      <ul className='flex gap-5 items-center p-5'>
       <li className='hover:bg-blue-200 p-2'>< NavLink className={({ isActive })=> isActive?"bg-blue-400 p-2":""} to="/">Home</NavLink></li>
        {
          isLogin ? (
              <>
                <li className='hover:bg-blue-200 p-1'>
                  < NavLink className={({isActive})=> isActive?"bg-blue-400 p-2":""} to="/post">Create Post</NavLink>
                </li>
                <button onClick={logouthandle}>
                <li className='hover:bg-red-700 p-2'>< NavLink className={({isActive})=> isActive?"bg-red-400 p-2":""} to="/">Logout</NavLink></li></button>
              </>
          ) : (  <button onClick={loginhandle}><li> < NavLink className={({isActive})=> isActive?"bg-blue-400 p-2":""} to = "/">Login</NavLink></li></button> )
        }
        </ul>
        
        
       
    </div>
  )
}

export default Navbar