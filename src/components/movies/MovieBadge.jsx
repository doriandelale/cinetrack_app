function MovieBadge({ label, type = 'genre' }) {
    const styles = {
        genre: 'bg-gray-700 text-gray-200',
        note: 'bg-cyan-500 text-black',
        year: 'bg-gray-800 text-gray-400',
    };

    return (
        <span className={`${styles[type]} rounded-full text-xs px-3 py-1 font-medium`}>
      {label}
    </span>
    );
}

export default MovieBadge;