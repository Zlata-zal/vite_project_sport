import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { routes } from './routes.data.jsx'
import NotFound from '../components/layout/screens/not-found/NotFound.jsx'
import { useAuth } from '../hooks/UseAuth.js'

const Router = () => {
  const { isAuth } = useAuth()
  return (
    <BrowserRouter>
      <Routes>
        {routes.map((route) => {
          const canAccess = !route.isAuth || (route.isAuth && isAuth);
          return canAccess ? (
            <Route
              key={route.path}
              path={route.path}
              element={route.element}
            />
          ) : null;
        })}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
export default Router