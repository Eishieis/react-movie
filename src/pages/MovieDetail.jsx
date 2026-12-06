
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'

function MovieDetail() {
    const { id } = useParams()
    const [movie, setMovie] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetch(`https://localhost:7205/api/movies/${id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Movie not found')
                }
                return response.json()
            })
            .then(data => {
                setMovie(data)
                setLoading(false)
            })
            .catch(error => {
                console.error(error)
                setError('Unable to load movie details.')
                setLoading(false)
            })
    }, [id])

    return (
        <>
            <Header />

            <main className="container py-5" style={{ minHeight: "70vh" }}>
                <h2 className="mb-4">Movie Details</h2>

                {loading && <p>Loading movie details...</p>}

                {error && <p className="text-danger">{error}</p>}

                {movie && (
                    <div className="card shadow-sm">
                        {movie.imageBlobName && (
                            <img
                                src={`https://localhost:7205/api/movies/image/${encodeURIComponent(movie.imageBlobName)}`}
                                className="card-img-top"
                                alt={movie.title}
                                style={{
                                    height: "450px",
                                    objectFit: "contain",
                                    padding: "15px"
                                }}
                                onError={(event) => {
                                    event.target.style.display = 'none'
                                }}
                            />
                        )}

                        <div className="card-body">
                            <h3 className="card-title">{movie.title}</h3>

                            <p><strong>Movie ID:</strong> {movie.id}</p>
                            <p><strong>Synopsis:</strong> {movie.synopsis}</p>
                            <p><strong>Genre:</strong> {movie.genre}</p>
                            <p><strong>Audience Rating:</strong> {movie.audienceRating}</p>
                            <p><strong>Runtime:</strong> {movie.runtimeHours}h {movie.runtimeMinutes}m</p>
                            <p><strong>Release Date:</strong> {new Date(movie.releaseDate).toLocaleDateString()}</p>

                            <Link to="/" className="btn btn-success mt-3">
                                Back to Movies
                            </Link>
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </>
    )
}

export default MovieDetail
