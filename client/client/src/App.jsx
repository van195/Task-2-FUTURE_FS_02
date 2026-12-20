import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './page/home/home'
import SignUp from './page/signUp/signUp'

function App() {

  return (
   <BrowserRouter>
     <Routes>
       <Route path='/' element={<Home/>} />
       <Route path='/sign' element={<SignUp type='register'/>} />
       <Route path='/log_in' element={<SignUp type='log-in'/>} />
     </Routes>
   </BrowserRouter>
  )
}

export default App
