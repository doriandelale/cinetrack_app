function SearchBar({ value, onChange, placeholder = 'Rechercher un film...' }) {
    return (
        <input

            type="text"

            value={value}

            onChange={e => onChange(e.target.value)}

            placeholder={placeholder}
            className="w-full px-4 py-3 bg-gray-800 text-gray-200 rounded-xl border border-gray-700 focus:outline-none focus:border-cyan-400 transition placeholder-gray-500"
        />
    );
}

export default SearchBar;