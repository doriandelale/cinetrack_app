const KEY = import.meta.env.VITE_TMDB_KEY;
const BASE = import.meta.env.VITE_TMDB_BASE;
const IMG = import.meta.env.VITE_IMG_BASE;

export const imgUrl = (path, size = 'w500') =>
    path ? `${IMG}/${size}${path}` : '/no-image.png';

export const getPopular = (page = 1, genre = '') =>
    `${BASE}/discover/movie?api_key=${KEY}&language=fr-FR&sort_by=popularity.desc&page=${page}${genre ? `&with_genres=${genre}` : ''}`;

export const searchMovies = (query, page = 1) =>
    `${BASE}/search/movie?api_key=${KEY}&language=fr-FR&query=${encodeURIComponent(query)}&page=${page}`;

export const getMovie = (id) =>
    `${BASE}/movie/${id}?api_key=${KEY}&language=fr-FR&append_to_response=credits,similar`;

export const getGenres = () =>
    `${BASE}/genre/movie/list?api_key=${KEY}&language=fr-FR`;