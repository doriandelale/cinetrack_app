import { useState } from 'react';
import { useWatchlist } from '../context/WatchlistContext';
import MovieCard from '../components/movies/MovieCard';
import EmptyState from '../components/ui/EmptyState';

function Watchlist() {
    const [activeTab, setActiveTab] = useState('toWatch');
    const { toWatch, watched, addToWatch, addWatched } = useWatchlist();

    const currentList = activeTab === 'toWatch' ? toWatch : watched;

    function handleMove(movie) {
        if (activeTab === 'toWatch') {
            addToWatch(movie);
            addWatched(movie);
        } else {
            addWatched(movie);
            addToWatch(movie);
        }
    }

    return (
        <div className="px-6 py-8 max-w-5xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-100 mb-6">Ma Liste</h1>

            {/* Onglets */}
            <div className="flex gap-4 mb-8">
                <button
                    onClick={() => setActiveTab('toWatch')}
                    className={`px-5 py-2 rounded-xl font-semibold text-sm transition ${
                        activeTab === 'toWatch'
                            ? 'bg-cyan-500 text-black'
                            : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                    }`}
                >
                    A voir ({toWatch.length})
                </button>
                <button
                    onClick={() => setActiveTab('watched')}
                    className={`px-5 py-2 rounded-xl font-semibold text-sm transition ${
                        activeTab === 'watched'
                            ? 'bg-green-500 text-black'
                            : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                    }`}
                >
                    Vus ({watched.length})
                </button>
            </div>

            {/* Liste */}
            {currentList.length === 0
                ? <EmptyState
                    message="Aucun film dans cette liste"
                    linkTo="/"
                    linkLabel="Decouvrir des films"
                />
                : <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {currentList.map(movie => (
                        <div key={movie.id} className="relative">
                            <MovieCard movie={movie} />
                            <button
                                onClick={() => handleMove(movie)}
                                className="w-full mt-1 text-xs py-1 bg-gray-800 text-gray-400 hover:bg-gray-700 rounded-lg transition"
                            >
                                {activeTab === 'toWatch' ? 'Deplacer vers Vus' : 'Deplacer vers A voir'}
                            </button>
                        </div>
                    ))}
                </div>
            }
        </div>
    );
}

export default Watchlist;