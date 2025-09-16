import React from 'react';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/styles/index.scss'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import Router from './routes/Routes'
import { RouterProvider } from 'react-router-dom' 
import AuthProvider from './providers/AuthProvider';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  }
})

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <Router />
      </QueryClientProvider>
    </AuthProvider>
  </React.StrictMode>,
)
