import React from 'react'
import { Route, Router, Routes } from 'react-router-dom'
import App_Layout from '../Layout/App_Layout'
import Home from '../Pages/Hero_sec/Home'
import Womens from '../Pages/Womens.jsx/Womens'
import Products from '../Pages/Hero_sec/compmonent/Products'
import Evirything from '../Pages/everything/Evirything'

function App_Routes() {
  return (
    <div>
      <Routes>
        <Route  element={<App_Layout/>}>
            <Route path='/' element={<Home/>}/>
            <Route path='/Womens' element={<Womens/>}/>
            <Route path='/Everything' element={<Evirything/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App_Routes
