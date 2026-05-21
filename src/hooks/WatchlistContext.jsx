import { createContext, useContext, useState, useEffect } from 'react';

const WatchlistContext = createContext(null);

export function WatchlistProvider({ children }) {
    const [toWatch, setToWatch] = useState(() => {
        const saved = localStorage.getItem('toWatch');
        return saved ? JSON.parse(saved) : [];
    });

    const [watched, setWatched] = useState(() => {
        const saved = localStorage.getItem('watched');
        return saved ? JSON.parse(saved) : [];
    });

    const [compareMovie, setCompareMovie] = useState(null);

    useEffect(() => {
        localStorage.setItem('toWatch', JSON.stringify(toWatch));
    }, [toWatch]);

    useEffect(() => {
        localStorage.setItem('watched', JSON.stringify(watched));
    }, [watched]);

    const toggle = (list, setList) => (movie) => {
        setList(prev =>
            prev.find(m => m.id === movie.id)
                ? prev.filter(m => m.id !== movie.id)
                : [...prev, movie]
        );
    };

    const addToWatch = toggle(toWatch, setToWatch);
    const addWatched = toggle(watched, setWatched);
    const isToWatch = (id) => toWatch.some(m => m.id === id);
    const isWatched = (id) => watched.some(m => m.id === id);

    return (
        <WatchlistContext.Provider value={{
            toWatch, watched,
            addToWatch, addWatched,
            isToWatch, isWatched,
            compareMovie, setCompareMovie
        }}>
            {children}
        </WatchlistContext.Provider>
    );
}

export function useWatchlist() {
    const ctx = useContext(WatchlistContext);
    if (!ctx) throw new Error('useWatchlist doit etre utilise dans WatchlistProvider');
    return ctx;
}