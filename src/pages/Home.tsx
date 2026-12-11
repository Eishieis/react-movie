
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'

// Defines the information received from the Movies API.
interface Movie {
    id: number
    title: string
    genre: string
    imageBlobName: string | null
    averageCriticScore: number
}

function Home() {
    // Stores the movies, loading status, errors, and search input.
    const [movies, setMovies] = useState < Movie[] > ([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')

    // Gets all movies from the API when the Home page loads.
    useEffect(() => {
        fetch('https://localhost:7205/api/movies')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch movies')
                }
                return response.json()
            })
            .then((data: Movie[]) => {
                // Saves the movies returned by the API.
                setMovies(data)
                setLoading(false)
            })
            .catch(error => {
                console.error(error)
                setError('Unable to load movies. Please try again.')
                setLoading(false)
            })
    }, [])

    // Filters movies based on the title or genre entered by the user.
    const filteredMovies = movies.filter(movie =>
        movie.title.toLowerCase().includes(search.toLowerCase()) ||
        movie.genre.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <>
            <Header />

            <main style={{ backgroundColor: '#F3EBDD', minHeight: '75vh' }}>
                <div className="container py-5">

                    {/* Welcome section introducing FreshPotatoes. */}
                    <section
                        className="p-4 p-md-5 mb-5 rounded-4 shadow-sm"
                        style={{
                            background: 'linear-gradient(120deg, #174D2B, #2E7D32)',
                            color: '#FFFFFF'
                        }}
                    >
                        <p
                            className="text-uppercase fw-semibold mb-2"
                            style={{ letterSpacing: '2px', fontSize: '12px' }}
                        >
                            Welcome to FreshPotatoes
                        </p>

                        <h2 className="fw-bold mb-3">
                            Find The Freshest Movie Rightnow
                        </h2>

                        <p className="mb-0" style={{ maxWidth: '550px', opacity: 0.9 }}>
                            Explore our movie collection and discover something
                            worth watching.
                        </p>

                        {/* Displays the total number of movies. */}
                        <div className="mt-4">
                            <span
                                className="badge rounded-pill px-3 py-2"
                                style={{
                                    backgroundColor: 'rgba(255,255,255,0.18)',
                                    color: '#FFFFFF'
                                }}
                            >
                                {movies.length} Movies in Collection
                            </span>
                        </div>
                    </section>

                    {/* Movie collection and search section. */}
                    <section>
                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                            <div>
                                <h3 className="fw-bold mb-1" style={{ color: '#174D2B' }}>
                                    Explore Movies
                                </h3>
                                <p className="text-secondary mb-0">
                                    Browse our latest movie collection.
                                </p>
                            </div>

                            {/* Allows users to search for movies or genres. */}
                            <div style={{ minWidth: '250px', maxWidth: '350px', flex: '1' }}>
                                <input
                                    type="search"
                                    className="form-control rounded-pill shadow-sm"
                                    placeholder="Search movies or genres..."
                                    value={search}
                                    onChange={event => setSearch(event.target.value)}
                                    aria-label="Search movies or genres"
                                />
                            </div>
                        </div>

                        {/* Displays loading, error, and empty collection messages. */}
                        {loading && (
                            <p className="text-secondary">Loading movies...</p>
                        )}

                        {error && (
                            <p className="text-danger">{error}</p>
                        )}

                        {!loading && !error && movies.length === 0 && (
                            <p className="text-secondary">No movies available.</p>
                        )}

                        {!loading && !error && movies.length > 0 && filteredMovies.length === 0 && (
                            <div className="text-center py-5">
                                <h5 className="fw-semibold">No movies found</h5>
                                <p className="text-secondary">
                                    Try searching for another title or genre.
                                </p>
                            </div>
                        )}

                        {/* Displays each movie as a card. */}
                        <div className="row g-4">
                            {filteredMovies.map(movie => (
                                <div
                                    className="col-12 col-sm-6 col-lg-4"
                                    key={movie.id}
                                >
                                    <div
                                        className="card h-100 border-0 shadow-sm"
                                        style={{
                                            backgroundColor: '#FFFFFF',
                                            borderRadius: '16px',
                                            overflow: 'hidden',
                                            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                                        }}
                                    >
                                        {/* Displays the movie poster. */}
                                        <div
                                            className="d-flex align-items-center justify-content-center"
                                            style={{
                                                height: '330px',
                                                backgroundColor: '#F8F8F5',
                                                padding: '18px'
                                            }}
                                        >
                                            {movie.imageBlobName ? (
                                                <img
                                                    src={`https://localhost:7205/api/movies/image/${encodeURIComponent(movie.imageBlobName)}`}
                                                    alt={movie.title}
                                                    style={{
                                                        maxHeight: '100%',
                                                        maxWidth: '100%',
                                                        objectFit: 'contain'
                                                    }}
                                                    onError={event => {
                                                        event.currentTarget.style.display = 'none'
                                                    }}
                                                />
                                            ) : (
                                                <span className="text-secondary">
                                                    No poster available
                                                </span>
                                            )}
                                        </div>

                                        <div className="card-body p-4 d-flex flex-column">
                                            <h5
                                                className="fw-bold mb-2"
                                                style={{ color: '#174D2B' }}
                                            >
                                                {movie.title}
                                            </h5>

                                            {/* Displays the movie genre. */}
                                            <div className="mb-3">
                                                <span
                                                    className="badge rounded-pill px-3 py-2"
                                                    style={{
                                                        backgroundColor: '#E8F3E9',
                                                        color: '#2E7D32',
                                                        fontWeight: 500
                                                    }}
                                                >
                                                    {movie.genre}
                                                </span>
                                            </div>

                                            {/* Displays the average score from published critic reviews. */}
                                            <p className="mb-4" style={{ color: '#174D2B' }}>
                                                <strong>Critic Score:</strong>{' '}
                                                {Number(movie.averageCriticScore).toFixed(1)} / 5
                                            </p>

                                            {/* Opens the selected movie's details page. */}
                                            <Link
                                                to={`/movie/${movie.id}`}
                                                className="btn btn-success mt-auto rounded-pill"
                                            >
                                                View Details
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </>
    )
}

export default Home
