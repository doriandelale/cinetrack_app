import { useState, useEffect, useRef } from 'react';

function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const controllerRef = useRef(null);

    useEffect(() => {
        if (!url) {
            setLoading(false);
            return;
        }

        if (controllerRef.current) controllerRef.current.abort();
        controllerRef.current = new AbortController();

        setLoading(true);
        setError(null);

        fetch(url, { signal: controllerRef.current.signal })
            .then(res => {
                if (!res.ok) throw new Error('Erreur reseau : ' + res.status);
                return res.json();
            })
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(err => {
                if (err.name !== 'AbortError') {
                    setError(err.message);
                    setLoading(false);
                }
            });

        return () => controllerRef.current.abort();
    }, [url]);

    return { data, loading, error };
}

export default useFetch;