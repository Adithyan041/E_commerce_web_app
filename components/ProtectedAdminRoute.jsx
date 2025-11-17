import React from 'react'
import { Navigate } from 'react-router-dom'
import { Authcontext } from '../Contextapi/Authcontext'
import { useContext } from 'react'

const ProtectedAdminRoute = ({children}) => {
    const {user}=useContext(Authcontext)
    if (!user){
      return <Navigate to={'/login'}/>
    }
    if (user.role!=='admin'){
      return <Navigate to={'/'}/>
    }
  return children
}

export default ProtectedAdminRoute