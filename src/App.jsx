import React, { useState } from 'react';
import Homepage from './components/Homepage/Homepage'
import About from './components/Aboutpage/About'
import Project from "./components/Projectpage/Project"
import Education from './components/Educationpage/Education'
import Backendinfo from "./components/Backendpage/Backendinfo"
import Preloader from './components/PreLoader/Preloader'
import ScrollNudge from './components/ScrollNudge/ScrollNudge'
import {Routes , Route} from 'react-router-dom'
const App = () => {
const [loading, setLoading] = useState(true);
  return (
    <>
    {loading && <Preloader onFinish={()=>setLoading(false)} />}
    <Routes>
      <Route path='/' element={<Homepage/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/projects' element={<Project/>}/>
      <Route path='/backend/info' element={<Backendinfo/>}/>
      <Route path='/education' element={<Education/>}/>
    </Routes>
    <ScrollNudge />
    </>
  )
}

export default App