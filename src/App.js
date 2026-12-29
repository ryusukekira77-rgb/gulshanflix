import React, { useState } from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Navbar from './Components/Navbar'

import Home from './Pages/Home'
import MovieDetail from './Pages/MovieDetail'
import Watch from './Pages/Watch'



function App() {
  const [search,setSearch]=useState("")
  return (
   <BrowserRouter>
  <Navbar search={search} setSearch={setSearch}/>

   <Routes>
     
    <Route path="/" element={<Home search={search}/>}/>
    <Route path="/movie/:id" element={<MovieDetail/>}/>
    <Route path='/watch/:id' element={<Watch/>}/>

   </Routes>
   
   </BrowserRouter>
  )
}

export default App
