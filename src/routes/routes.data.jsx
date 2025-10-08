import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from '../components/layout/screens/home/Home';
import Auth from '../components/layout/screens/auth/Auth';
import NewWorkout from '../components/layout/screens/new-workout/NewWorkout';
import Profile from '../components/layout/screens/profile/Profile';
import NewExercise from '../components/layout/screens/new-exercise/NewExercise';
import Workout from '../components/layout/screens/workouts/detail/Workout';
import ListWorkouts from '../components/layout/screens/workouts/list/ListWorkouts';
import ExerciseLog from '../components/layout/screens/exercise-log/ExerciseLog';
export const routes = [
  {
    path: '/auth',
    element: <Auth />,
    isAuth: false,
  }, 
  {
    path: '/',
    element: <Home />,
    isAuth: true,
  },
  {
    path: '/new-workout',
    element: <NewWorkout />,
    isAuth: true,
  },
  {
    path: '/profile',
    element: <Profile />,
    isAuth: true,
  },
  {
    path: '/new-exercise',
    element: <NewExercise />,
    isAuth: true,
  },
  {
    path: '/workout/:id',
    element: <Workout/>,
    isAuth: true,
  }, 
  {
    path: '/workouts',
    element: <ListWorkouts/>,
    isAuth: true,
  },
  {
    path: 'exercise-log/:id',
    element: <ExerciseLog/>,
    isAuth: true,
  }
];