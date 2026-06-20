
import React, { createContext, useState } from 'react'

export const authcontext = createContext();
const AuthContext = ({children}) => {

    const [ isLogin,setIsLoged ] = useState(false);

    const login =()  =>setIsLoged(true);
    const logout =() =>setIsLoged(false);



  return (
   <authcontext.Provider value={{ isLogin , login,logout }}>
        {children}
   </authcontext.Provider>
  )
}

export default AuthContext