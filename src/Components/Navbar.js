import React from 'react'
import './Navbar.css'

function Navbar({search,setSearch}) {
  return (
  
        <nav>
            <div className='logo'>
                <p>Gulshan<span>Flix</span></p>
            </div>

            <div className='search-box'>
                <input type='text' placeholder='Search movies...'
                value={search}
                onChange={(e)=>setSearch(e.target.value)}/>
            </div>
        </nav>
      

  )
}

export default Navbar
