import React, { useEffect, useState } from 'react'
import './Home.css'
import {useNavigate} from 'react-router-dom'

function Home({search}) {
    const [movie,setMovie]=useState([])
  const [error,setError]=useState()
  const [loading,setLoading]=useState(true)
  const navigate=useNavigate()
 

  

  useEffect(()=>{
    const fetchData=async()=>{
      const API=process.env.REACT_APP_TMDB_KEY
      
      try{
        const url=search.trim()
               ? `https://api.themoviedb.org/3/search/movie?api_key=${API}&query=${encodeURIComponent(search)}`
               :`https://api.themoviedb.org/3/movie/now_playing?api_key=${API}`;
        
        const response=await fetch(url)
        if(!response.ok) throw new Error("Movie load nahi ho pai")

          const data=await response.json()
          console.log(data.results)
          setMovie(data.results)
      }
      catch(error){
            setError(error.message)
      }
      finally{
        setLoading(false)
      }

    }
    fetchData()
  },[search])

  if(loading) return <p>loading...</p>
  if(error) return <p>Error:{error}</p>

  return (
    <div className='home-conatiner'>

     

      <div className='movie-container'>
        
        {
          movie.map(function(obj,key){
            return(
              <div className='movie-card' key={obj.id} onClick={()=>navigate(`/movie/${obj.id}`)}>
                <img src={'https://image.tmdb.org/t/p/w500'+obj.poster_path}/>
                  <div className='card-info'>
                    <h3>{obj.original_title}</h3>

                    </div>


                </div>
            )
          })
        }
      </div>
      
    </div>
  )
}

export default Home


