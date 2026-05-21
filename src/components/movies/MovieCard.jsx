import { Link } from 'react-router-dom';
import { imgUrl } from '../../services/tmdb';
import { useWatchlist } from '../../context/WatchlistContext';




function MovieCard({ movie }) {
    const { addToWatch, addWatched, isToWatch, isWatched } = useWatchlist();

    return (


        <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition-transform duration-200">
            <Link to={`/film/${movie.id}`}>
                <img
                    src={imgUrl(movie.poster_path)}

                    alt={movie.title}
                    className="w-full object-cover"
                />

                <div className="p-3">
                    <p className="text-gray-200 font-semibold text-sm truncate">{movie.title}</p>
                    <p className="text-gray-500 text-xs mt-1">
                        {movie.release_date?.slice(0, 4)} · ⭐ {movie.vote_average?.toFixed(1)}/10
                    </p>
                </div>
            </Link>


            <div className="flex gap-2 px-3 pb-3">

                <button
                    onClick={() => addToWatch(movie)}
                    className={`flex-1 text-xs py-1 rounded-lg font-semibold transition ${
                        isToWatch(movie.id)
                            ? 'bg-cyan-500 text-black'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                >
                    {isToWatch(movie.id) ? '✓ A voir' : '+ A voir'}


                 </button>
                <button
                    onClick={() => addWatched(movie)}
                    className={`flex-1 text-xs py-1 rounded-lg font-semibold transition ${
                        
                        isWatched(movie.id)
                            ? 'bg-green-500 text-black'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                >
                    {isWatched(movie.id) ? '✓ Vu' : '+ Vu'}
                </button>
            </div>
        </div>
    );
}

export default MovieCard;