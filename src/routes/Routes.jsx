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
          if (route.isAuth && !isAuth) {
            return false
          }
          return (
            <Route
              key={route.path}
              path={route.path}
              element={route.element}
            />
        )})}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
export default Router