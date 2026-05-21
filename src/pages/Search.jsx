import { useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { searchMovies } from '../services/tmdb';
import useFetch from '../hooks/useFetch';
import MovieGrid from '../components/movies/MovieGrid';
import EmptyState from '../components/ui/EmptyState';
import Loader from '../components/ui/Loader';

function Search() {
    const [searchParams, setSearchParams] = useSearchParams();
    const initialQuery = searchParams.get('q') || '';
    const [input, setInput] = useState(initialQuery);
    const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(input);
            if (input.trim()) setSearchParams({ q: input });
        }, 400);
        return () => clearTimeout(timer);
    }, [input]);

    const { data, loading, error } = useFetch(
        debouncedQuery.trim() ? searchMovies(debouncedQuery) : null
    );

    return (
        <div className="px-6 py-8">
            <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Rechercher un film..."
                className="w-full px-4 py-3 bg-gray-800 text-gray-200 rounded-xl border border-gray-700 focus:outline-none focus:border-cyan-400 transition placeholder-gray-500 mb-6"
            />

            {!debouncedQuery.trim() && (
                <EmptyState message="Tapez un titre pour rechercher un film" />
            )}

            {loading && <Loader />}
            {error && <p className="text-red-400 text-center py-10">Erreur : {error}</p>}

            {data && (
                <>
                    <p className="text-gray-400 text-sm mb-4">
                        {data.results.length} film(s) pour "{debouncedQuery}"
                    </p>
                    {data.results.length === 0
                        ? <EmptyState message="Aucun resultat" linkTo="/" linkLabel="Retour a la decouverte" />
                        : <MovieGrid movies={data.results} />
                    }
                </>
            )}
        </div>
    );
}

export default Search;