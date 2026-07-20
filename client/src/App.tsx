import { useEffect, useState,  } from 'react'
import { Route, Routes } from 'react-router'
import './App.css'
import Dashboard from './pages/Dashboard'
import type { DashboardProps } from './pages/Dashboard'

function App() {
  let dashProps: DashboardProps;

  useEffect(() => {

  })
  return (
    <>
      <Routes>
        <Route path='/' element={<Dashboard {...} />} />
      </Routes>
    </>
  )
}

export default App
