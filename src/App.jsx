import React from 'react'
import Home from './PAGE/Home'
import Contact from './PAGE/Contact'
import About from './PAGE/About'
import Login from './PAGE/Login'
import { Route, Routes } from 'react-router-dom'
import Header from './COMPONENT/Header'
import NotFound from './PAGE/NotFound'

const App = () => {
  return (
    <>
    <Header/>
    <Routes>

      <Route path='/' element={<Home/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/' element={<Login/>}/>
      <Route path='*' element={<NotFound/>}/>

    </Routes>
    
    </>
  )
}

export default App