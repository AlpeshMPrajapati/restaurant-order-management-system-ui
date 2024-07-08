import React from 'react'
import { Navigate } from 'react-router-dom';
const PrivateRoute = ({children}) => {
   const isLoggedIn = true;
   
    if(isLoggedIn){
        return children;
    }
    else{
        return <Navigate to='/login'/>
    }
}

export default PrivateRoute