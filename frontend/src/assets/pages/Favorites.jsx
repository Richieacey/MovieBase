import "../css/Favorites.css"
import { useMovieContext } from "../contexts/MovieContext"
import MovieCard from "../components/MovieCard"

function Favorites(){
    const {favorites} = useMovieContext();
    if (favorites){
        return (
            <div className="favorites">
                <h2>Your Favorites</h2>
                <div className="movies-grid">
                    {favorites.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            </div>
           
        )
    }

    return (
        <div className="favorites-empty">
            <h2>No favorite movies added yet!</h2>
            <p>Go back to the home page and add some movies to your favorites.</p>
        </div>
    )
}


export default Favorites