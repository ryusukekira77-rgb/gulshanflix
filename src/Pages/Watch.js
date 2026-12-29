import React, { useState,useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './Watch.css'

function Watch() {
    const {id}=useParams()
    const navigate=useNavigate()
    const [key,setKey]=useState("")
    useEffect(()=>{
        const  API=process.env.REACT_APP_TMDB_KEY
        const loadTrailer=async()=>{
           const res=await fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API}`)
           const data=await res.json()
           const v=
           data.results?.find((x)=>x.site==="YouTube" && x.type==="Trailer") ||
           data.results?.find((x)=>x.site==="YouTube" && x.type==="Treaser")||
           data.results?.find((x)=>x.site==="YouTube")
           if(v)setKey(v.key)
        }
        loadTrailer()

    },[id])
  return (
    <div className='watch-page'>
    <div className='watch-container'>
       
        {
            key ? (
                <iframe 
                src={`https://www.youtube.com/embed/${key}`} 
                allowFullScreen/>
            ):(
                <p>Trailer note found</p>
            )
        }
        <div className='watch-button'>
        <button className='button-back' onClick={()=>navigate(-1)}>Go Back</button>
        </div>
    
    </div>
    </div>
  )
}

export default Watch

