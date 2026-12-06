
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'

function Home() {
    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetch('https://localhost:7205/api/movies')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch movies')
                }
                return response.json()
            })
            .then(data => {
                setMovies(data)
                setLoading(false)
            })
            .catch(error => {
                console.error(error)
                setError('Unable to load movies. Please try again.')
                setLoading(false)
            })
    }, [])

    return (
        <>
            <Header />

            <main
                style={{
                    backgroundColor: '#F3EBDD',
                    minHeight: '70vh'
                }}
            >
                <div className="container py-5">

                    <div className="mb-5">
                        <h2 className="fw-semibold mb-2">
                            Explore Movies!
                        </h2>
                        <p className="text-secondary">
                            Find the freshest movies to watch.
                        </p>
                    </div>

                    {loading && (
                        <p className="text-secondary">Loading movies...</p>
                    )}

                    {error && (
                        <p className="text-danger">{error}</p>
                    )}

                    {!loading && !error && movies.length === 0 && (
                        <p className="text-secondary">No movies available.</p>
                    )}

                    <div className="row g-4">
                        {movies.map(movie => (
                            <div
                                className="col-12 col-sm-6 col-lg-4"
                                key={movie.id}
                            >
                                <div
                                    className="card h-100 border-0 shadow-sm"
                                    style={{
                                        backgroundColor: '#FFFFFF',
                                        borderRadius: '12px',
                                        overflow: 'hidden'
                                    }}
                                >
                                    {movie.imageBlobName ? (
                                        <img
                                            src={`https://localhost:7205/api/movies/image/${encodeURIComponent(movie.imageBlobName)}`}
                                            alt={movie.title}
                                            style={{
                                                height: '320px',
                                                width: '100%',
                                                objectFit: 'contain',
                                                padding: '15px'
                                            }}
                                            onError={(event) => {
                                                event.target.style.display = 'none'
                                            }}
                                        />
                                    ) : (
                                        <div className="text-center text-secondary py-5">
                                            No poster available
                                        </div>
                                    )}

                                    <div className="card-body px-3 pt-2 pb-4">
                                        <h5 className="fw-semibold mb-1">
                                            {movie.title}
                                        </h5>

                                        <p className="text-secondary small mb-3">
                                            {movie.genre}
                                        </p>

                                        <Link
                                            to={`/movie/${movie.id}`}
                                            className="btn btn-sm btn-outline-success"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </main>

            <Footer />
        </>
    )
}

export default Home
