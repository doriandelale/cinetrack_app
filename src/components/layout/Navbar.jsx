import { Link, useNavigate } from 'react-router-dom';

import { useState } from 'react';

import { useWatchlist } from '../../context/WatchlistContext';

function Navbar() {

     const [query, setQuery] = useState('');
     const navigate = useNavigate();
    const { toWatch, watched } = useWatchlist();
    const total = toWatch.length + watched.length;

    function handleSearch(e) {

        e.preventDefault();
        if (query.trim()) {

            navigate(`/recherche?q=${encodeURIComponent(query)}`);
            setQuery('');
        }
    }


    return (

        <nav className="bg-gray-950 border-b border-gray-800 px-6 py-4 flex items-center justify-between gap-4">

            <Link to="/" className="text-cyan-400 font-bold text-xl tracking-tight flex-shrink-0">
                CineTrack

            </Link>


            <form onSubmit={handleSearch} className="flex-1 max-w-md">

                <input
                    type="text"

                    value={query}

                    onChange={e => setQuery(e.target.value)}
                    placeholder="Rechercher un film..."
                    className="w-full px-4 py-2 bg-gray-800 text-gray-200 rounded-xl border border-gray-700 focus:outline-none focus:border-cyan-400 transition placeholder-gray-500 text-sm"
                />
            </form>

            <div className="flex items-center gap-6">

                <Link to="/" className="text-gray-400 hover:text-cyan-400 transition text-sm font-medium">
                    Decouverte
                </Link>
                <Link to="/ma-liste" className="text-gray-400 hover:text-cyan-400 transition text-sm font-medium flex items-center gap-1">
                    Ma Liste
                    {total > 0 && (
                        <span className="bg-cyan-500 text-black text-xs font-bold px-2 py-0.5 rounded-full">
              {total}
            </span>
                    )}
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;