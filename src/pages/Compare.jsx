import { useSearchParams, useNavigate } from 'react-router-dom';
import { getMovie, imgUrl } from '../services/tmdb';
import useFetch from '../hooks/useFetch';
import Loader from '../components/ui/Loader';

function CompareSection({ movie }) {
    if (!movie) return null;

    const castIds = new Set(movie.credits?.cast?.map(a => a.id) || []);

    return (
        <div className="flex-1 bg-gray-900 rounded-xl overflow-hidden">
            <img
                src={imgUrl(movie.backdrop_path, 'w780')}
                alt={movie.title}
                className="w-full h-40 object-cover brightness-50"
            />
            <div className="p-5">
                <h2 className="text-xl font-bold text-gray-100 mb-1">{movie.title}</h2>
                <p className="text-gray-500 text-sm mb-4">{movie.release_date?.slice(0, 4)}</p>

                <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                        <span className="text-gray-500">Note</span>
                        <span className="text-cyan-400 font-semibold">⭐ {movie.vote_average?.toFixed(1)}/10</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">Duree</span>
                        <span className="text-gray-200">{movie.runtime} min</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">Budget</span>
                        <span className="text-gray-200">
              {movie.budget ? `${(movie.budget / 1000000).toFixed(0)}M$` : 'N/A'}
            </span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">Recettes</span>
                        <span className="text-gray-200">
              {movie.revenue ? `${(movie.revenue / 1000000).toFixed(0)}M$` : 'N/A'}
            </span>
                    </div>
                </div>

                <div className="mt-4">
                    <p className="text-gray-500 text-xs uppercase tracking-wide mb-2">Genres</p>
                    <div className="flex flex-wrap gap-2">
                        {movie.genres?.map(g => (
                            <span key={g.id} className="bg-gray-700 text-gray-200 rounded-full text-xs px-3 py-1">
                {g.name}
              </span>
                        ))}
                    </div>
                </div>

                <div className="mt-4">
                    <p className="text-gray-500 text-xs uppercase tracking-wide mb-2">Synopsis</p>
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-4">{movie.overview}</p>
                </div>
            </div>
        </div>
    );
}

function Compare() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const idA = searchParams.get('a');
    const idB = searchParams.get('b');

    const { data: movieA, loading: loadingA } = useFetch(idA ? getMovie(idA) : null);
    const { data: movieB, loading: loadingB } = useFetch(idB ? getMovie(idB) : null);

    const castA = new Set(movieA?.credits?.cast?.map(a => a.id) || []);
    const commonCast = movieB?.credits?.cast?.filter(a => castA.has(a.id)) || [];

    if (loadingA || loadingB) return <Loader />;

    return (
        <div className="px-6 py-8 max-w-6xl mx-auto">
            <button
                onClick={() => navigate(-1)}
                className="text-gray-400 hover:text-cyan-400 text-sm mb-6 block transition"
            >
                ← Retour
            </button>

            <h1 className="text-2xl font-bold text-gray-100 mb-8">Comparaison de films</h1>

            <div className="flex gap-6 flex-wrap">
                <CompareSection movie={movieA} />
                <CompareSection movie={movieB} />
            </div>

            {/* Casting commun */}
            {commonCast.length > 0 && (
                <div className="mt-10">
                    <h2 className="text-lg font-semibold text-gray-100 mb-4">
                        Acteurs en commun ({commonCast.length})
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        {commonCast.map(actor => (
                            <div key={actor.id} className="flex items-center gap-2 bg-gray-800 rounded-xl px-3 py-2">
                                <img
                                    src={imgUrl(actor.profile_path, 'w92')}
                                    alt={actor.name}
                                    className="w-8 h-8 rounded-full object-cover"
                                />
                                <span className="text-gray-200 text-sm">{actor.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Compare;