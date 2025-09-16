import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from '../components/layout/screens/home/Home';
import Auth from '../components/layout/screens/auth/Auth';
import NewWorkout from '../components/layout/screens/new-workout/NewWorkout';
import Profile from '../components/layout/screens/profile/Profile';
import NewExercise from '../components/layout/screens/new-exercise/NewExercise';


export const routes = [
  {
    path: '/auth',
    element: <Auth />,
    isAuth: false,
  }, 
  {
    path: '/',
    element: <Home />,
    isAuth: false,
  },
  {
    path: '/new-workout',
    element: <NewWorkout />,
    isAuth: true,
  },
  {
    path: '/profile',
    element: <Profile />,
    isAuth: false,
  },
  {
    path: '/new-exercise',
    element: <NewExercise />,
    isAuth: false,
  }
];