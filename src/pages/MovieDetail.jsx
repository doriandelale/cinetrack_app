import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getMovie, imgUrl } from '../services/tmdb';
import useFetch from '../hooks/useFetch';
import { useWatchlist } from '../context/WatchlistContext';
import CastCard from '../components/movies/CastCard';
import MovieCard from '../components/movies/MovieCard';
import Loader from '../components/ui/Loader';

function MovieDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToWatch, addWatched, isToWatch, isWatched } = useWatchlist();
    const { data: movie, loading, error } = useFetch(getMovie(id));
    const [compareMode, setCompareMode] = useState(false);
    const pendingCompare = localStorage.getItem('compareId');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    function handleCompare() {
        if (pendingCompare && pendingCompare !== id) {
            navigate(`/compare?a=${pendingCompare}&b=${id}`);
            localStorage.removeItem('compareId');
        } else {
            localStorage.setItem('compareId', id);
            setCompareMode(true);
        }
    }

    if (loading) return <Loader />;
    if (error) return <p className="text-red-400 text-center py-10">Erreur : {error}</p>;
    if (!movie) return null;

    return (
        <div className="text-gray-200">

            {/* Hero Banner */}
            <div className="relative h-72 overflow-hidden">
                <img
                    src={imgUrl(movie.backdrop_path, 'w1280')}
                    alt={movie.title}
                    className="absolute inset-0 w-full h-full object-cover brightness-40"
                />
                <div className="relative z-10 flex items-end h-full px-6 pb-6">
                    <div>
                        <button
                            onClick={() => navigate(-1)}
                            className="text-gray-400 hover:text-cyan-400 text-sm mb-3 block transition"
                        >
                            ← Retour
                        </button>
                        <h1 className="text-3xl font-bold text-white">{movie.title}</h1>
                        <p className="text-gray-400 text-sm mt-1">
                            {movie.release_date?.slice(0, 4)} · {movie.runtime} min · ⭐ {movie.vote_average?.toFixed(1)}/10
                        </p>
                    </div>
                </div>
            </div>

            <div className="px-6 py-8 max-w-5xl mx-auto">

                {/* Message comparaison en attente */}
                {compareMode && (
                    <div className="bg-cyan-900 border border-cyan-500 rounded-xl px-4 py-3 mb-6 text-cyan-300 text-sm">
                        Film selectionne pour comparaison. Allez sur un autre film et cliquez "Comparer avec ce film".
                    </div>
                )}

                {pendingCompare && pendingCompare !== id && (
                    <div className="bg-gray-800 border border-gray-600 rounded-xl px-4 py-3 mb-6 text-gray-300 text-sm">
                        Un film est en attente de comparaison. Cliquez "Comparer avec ce film" pour lancer la comparaison.
                    </div>
                )}

                {/* Infos */}
                <div className="flex gap-6 mb-8">
                    <img
                        src={imgUrl(movie.poster_path, 'w342')}
                        alt={movie.title}
                        className="w-36 rounded-xl flex-shrink-0"
                    />
                    <div>
                        {/* Genres */}
                        <div className="flex flex-wrap gap-2 mb-4">
                            {movie.genres?.map(g => (
                                <span key={g.id} className="bg-gray-700 text-gray-200 rounded-full text-xs px-3 py-1">
                  {g.name}
                </span>
                            ))}
                        </div>

                        {/* Synopsis */}
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">{movie.overview}</p>

                        {/* Boutons */}
                        <div className="flex gap-3 flex-wrap">
                            <button
                                onClick={() => addToWatch(movie)}
                                className={`px-5 py-2 rounded-xl font-semibold text-sm transition ${
                                    isToWatch(movie.id)
                                        ? 'bg-cyan-500 text-black'
                                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                }`}
                            >
                                {isToWatch(movie.id) ? '✓ Dans ma liste' : '+ A voir'}
                            </button>
                            <button
                                onClick={() => addWatched(movie)}
                                className={`px-5 py-2 rounded-xl font-semibold text-sm transition ${
                                    isWatched(movie.id)
                                        ? 'bg-green-500 text-black'
                                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                }`}
                            >
                                {isWatched(movie.id) ? '✓ Vu' : '+ Marquer comme vu'}
                            </button>
                            <button
                                onClick={handleCompare}
                                className="px-5 py-2 rounded-xl font-semibold text-sm bg-purple-700 text-white hover:bg-purple-600 transition"
                            >
                                {pendingCompare && pendingCompare !== id ? 'Comparer avec ce film' : 'Comparer'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Casting */}
                {movie.credits?.cast?.length > 0 && (
                    <div className="mb-8">
                        <h2 className="text-lg font-semibold text-gray-100 mb-4">Casting</h2>
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {movie.credits.cast.slice(0, 15).map(actor => (
                                <CastCard key={actor.id} actor={actor} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Films similaires */}
                {movie.similar?.results?.length > 0 && (
                    <div>
                        <h2 className="text-lg font-semibold text-gray-100 mb-4">Films similaires</h2>
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {movie.similar.results.slice(0, 10).map(m => (
                                <div key={m.id} className="w-36 flex-shrink-0">
                                    <MovieCard movie={m} />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}

export default MovieDetail;