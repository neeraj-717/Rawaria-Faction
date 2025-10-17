import React from 'react'
import Hadder from './Hadder'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

function App_Layout() {
  return (
    <div>
      <Hadder/>
      <main>
        <Outlet/>
      </main>
      <Footer/>
    </div>
  )
}

export default App_Layout
