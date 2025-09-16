import React, { useEffect } from 'react'
import { createContext } from 'react'
import { useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';
import { TOKEN } from '../app.constants';
import { useState } from 'react';



export const AuthContext = createContext();

const AuthProvider = ({children}) => {
    const [isAuth, setIsAuth] = useState(!!Cookies.get(TOKEN))

  return (
    <AuthContext.Provider value={{isAuth, setIsAuth}}>
        {children} 
    </AuthContext.Provider>
  )
}

export default AuthProvider