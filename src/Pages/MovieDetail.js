import { useEffect, useState } from 'react'
import './MovieDetail.css'
import { useNavigate, useParams } from 'react-router-dom'

function MovieDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  const API = process.env.REACT_APP_TMDB_KEY
  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API}`)
        if (!res.ok) throw new Error("Failed to fetch movie")

        const finalData = await res.json()
        setMovie(finalData)

      }
      catch (err) {
        setError(err.message)

      }
      finally {
        setLoading(false)

      }
    }
    fetchMovie()


  }, [id])
  if (!movie) return <p>Loading...</p>

  return (
    <div className='detail-container'>
      <div className='detail-content'>
        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} />
      </div>

      <div className='detail-info'>
        <h1>{movie.title}</h1>
        <p className='tagline'>{movie.tagline}</p>
        <p><strong>Release Date:</strong>{movie.release_date}</p>
        <p><strong>Rating:</strong>⭐{movie.vote_average?.toFixed(1)}/10</p>
        <p className='overview'>{movie.overview}</p>

        <div className='btn'>
          <button className='btn-watch' onClick={() => navigate(`/watch/${id}`)}> Watch Trailer </button>
          <button className='btn-back' onClick={() => navigate(-1)}> Go Back </button>
        </div>
      </div>


    </div>
  )
}

export default MovieDetail
