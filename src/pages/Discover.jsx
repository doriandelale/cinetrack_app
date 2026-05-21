import { useSearchParams } from 'react-router-dom';
import { getPopular, getGenres } from '../services/tmdb';
import useFetch from '../hooks/useFetch';
import MovieGrid from '../components/movies/MovieGrid';
import Pagination from '../components/ui/Pagination';
import Loader from '../components/ui/Loader';

function Discover() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = parseInt(searchParams.get('page') || '1');
    const genre = searchParams.get('genre') || '';

    const { data, loading, error } = useFetch(getPopular(page, genre));
    const { data: genresData } = useFetch(getGenres());

    function handlePageChange(newPage) {
        setSearchParams({ page: newPage, ...(genre && { genre }) });
        window.scrollTo(0, 0);
    }

    function handleGenreChange(genreId) {
        setSearchParams({ page: 1, ...(genreId && { genre: genreId }) });
    }

    if (loading) return <Loader />;
    if (error) return <p className="text-red-400 text-center py-10">Erreur : {error}</p>;

    return (
        <div className="px-6 py-8">
            <h1 className="text-2xl font-bold text-gray-100 mb-6">Films populaires</h1>

            {/* Filtres par genre */}
            {genresData && (
                <div className="flex flex-wrap gap-2 mb-6">
                    <button
                        onClick={() => handleGenreChange('')}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                            genre === ''
                                ? 'bg-cyan-500 text-black'
                                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                        }`}
                    >
                        Tous
                    </button>
                    {genresData.genres.map(g => (
                        <button
                            key={g.id}
                            onClick={() => handleGenreChange(String(g.id))}
                            className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                                genre === String(g.id)
                                    ? 'bg-cyan-500 text-black'
                                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                            }`}
                        >
                            {g.name}
                        </button>
                    ))}
                </div>
            )}

            <MovieGrid movies={data.results} />
            <Pagination
                page={page}
                totalPages={data.total_pages}
                onPageChange={handlePageChange}
            />
        </div>
    );
}

export default Discover;