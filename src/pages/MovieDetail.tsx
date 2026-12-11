
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'

// Defines the movie information received from the API.
interface Movie {
    id: number
    title: string
    synopsis: string
    genre: string
    audienceRating: string
    runtimeHours: number
    runtimeMinutes: number
    releaseDate: string
    imageBlobName: string | null
}

// Defines the information returned for each published critic review.
interface Review {
    id: number
    movieId: number
    criticName: string
    rating: number
    reviewText: string
    publishedAtUtc: string | null
}

function MovieDetail() {
    // Gets the movie ID from the URL.
    const { id } = useParams < { id: string } > ()

    // Stores the movie details and published reviews.
    const [movie, setMovie] = useState < Movie | null > (null)
    const [reviews, setReviews] = useState < Review[] > ([])

    // Tracks loading states and error messages.
    const [loading, setLoading] = useState(true)
    const [reviewsLoading, setReviewsLoading] = useState(true)
    const [error, setError] = useState('')
    const [reviewsError, setReviewsError] = useState('')

    // Fetches the movie details and its published reviews.
    useEffect(() => {
        if (!id) {
            setError('Invalid movie ID.')
            setLoading(false)
            setReviewsLoading(false)
            return
        }

        // Resets the page states when another movie is selected.
        setLoading(true)
        setReviewsLoading(true)
        setError('')
        setReviewsError('')

        // Gets the selected movie from the API.
        fetch(`https://localhost:7205/api/movies/${id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Movie not found')
                }
                return response.json()
            })
            .then((data: Movie) => {
                setMovie(data)
            })
            .catch(error => {
                console.error(error)
                setError('Unable to load movie details.')
            })
            .finally(() => {
                setLoading(false)
            })

        // Gets published critic reviews for the selected movie.
        fetch(`https://localhost:7205/api/movies/${id}/reviews`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Unable to load critic reviews.')
                }
                return response.json()
            })
            .then((data: Review[]) => {
                setReviews(data)
            })
            .catch(error => {
                console.error(error)
                setReviewsError('Unable to load critic reviews.')
            })
            .finally(() => {
                setReviewsLoading(false)
            })
    }, [id])

    return (
        <>
            <Header />

            <main className="container py-5" style={{ minHeight: '70vh' }}>
                <h2 className="mb-4">Movie Details</h2>

                {/* Displays a loading message or an error if needed. */}
                {loading && <p>Loading movie details...</p>}

                {error && <p className="text-danger">{error}</p>}

                {movie && (
                    <>
                        {/* Displays the selected movie's information. */}
                        <div className="card shadow-sm mb-5">
                            {movie.imageBlobName && (
                                <img
                                    src={`https://localhost:7205/api/movies/image/${encodeURIComponent(movie.imageBlobName)}`}
                                    className="card-img-top"
                                    alt={movie.title}
                                    style={{
                                        height: '450px',
                                        objectFit: 'contain',
                                        padding: '15px'
                                    }}
                                    onError={(event) => {
                                        event.currentTarget.style.display = 'none'
                                    }}
                                />
                            )}

                            <div className="card-body">
                                <h3 className="card-title">{movie.title}</h3>

                                <p><strong>Movie ID:</strong> {movie.id}</p>
                                <p><strong>Synopsis:</strong> {movie.synopsis}</p>
                                <p><strong>Genre:</strong> {movie.genre}</p>
                                <p><strong>Audience Rating:</strong> {movie.audienceRating}</p>
                                <p>
                                    <strong>Runtime:</strong>{' '}
                                    {movie.runtimeHours}h {movie.runtimeMinutes}m
                                </p>
                                <p>
                                    <strong>Release Date:</strong>{' '}
                                    {new Date(movie.releaseDate).toLocaleDateString()}
                                </p>

                                {/* Returns the user to the movie collection. */}
                                <Link to="/" className="btn btn-success mt-3">
                                    Back to Movies
                                </Link>
                            </div>
                        </div>

                        {/* Displays published critic reviews for this movie. */}
                        <section className="mb-5">
                            <h3 className="mb-4">Critic Reviews</h3>

                            {reviewsLoading && (
                                <p>Loading critic reviews...</p>
                            )}

                            {reviewsError && (
                                <p className="text-danger">{reviewsError}</p>
                            )}

                            {/* Shows a message when no published reviews are available. */}
                            {!reviewsLoading && !reviewsError && reviews.length === 0 && (
                                <p className="text-muted">
                                    No published critic reviews yet.
                                </p>
                            )}

                            {/* Displays each review with the critic's name and rating. */}
                            {reviews.map(review => (
                                <div className="card shadow-sm mb-3" key={review.id}>
                                    <div className="card-body">
                                        <h5 className="card-title">
                                            {review.criticName}
                                        </h5>

                                        <p className="text-success fw-bold">
                                            Rating: {review.rating} / 5
                                        </p>

                                        <p>{review.reviewText}</p>

                                        {/* Displays the publication date when available. */}
                                        {review.publishedAtUtc && (
                                            <small className="text-muted">
                                                Published:{' '}
                                                {new Date(
                                                    review.publishedAtUtc
                                                ).toLocaleDateString()}
                                            </small>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </section>
                    </>
                )}
            </main>

            <Footer />
        </>
    )
}

export default MovieDetail
