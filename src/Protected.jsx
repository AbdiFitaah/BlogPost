import React, { useContext } from 'react'
import { authcontext } from './AuthContext'
import { Navigate } from 'react-router';

const Protected = ({element}) => {

        const {isLogin} = useContext(authcontext);
        if(!isLogin) return <Navigate to={"/"}></Navigate>

  return element;
}

export default Protected